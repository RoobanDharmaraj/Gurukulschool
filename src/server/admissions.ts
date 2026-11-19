import { admissionSchema } from "../lib/admission-schema";

export type AdmissionEnvironment = {
  RESEND_API_KEY?: string;
  ADMISSIONS_FROM_EMAIL?: string;
  ADMISSIONS_TO_EMAIL?: string;
};

const reply = (body: unknown, status = 200) =>
  Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
const escape = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ]!,
  );

export async function handleAdmission(
  request: Request,
  env: AdmissionEnvironment,
  deliver: typeof fetch = fetch,
): Promise<Response> {
  if (request.method !== "POST")
    return new Response("Method not allowed", {
      status: 405,
      headers: { Allow: "POST" },
    });
  // Same-origin JSON requests keep third-party sites from submitting through this endpoint.
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin)
    return reply(
      { message: "Please send your enquiry from the school website." },
      403,
    );
  if (
    !request.headers
      .get("content-type")
      ?.toLowerCase()
      .includes("application/json")
  )
    return reply(
      { message: "Please submit the enquiry using the website form." },
      415,
    );
  if (Number(request.headers.get("content-length")) > 12000)
    return reply(
      { message: "Your enquiry is too long. Please shorten the message." },
      413,
    );
  let raw: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader)
      return reply({ message: "Please complete the enquiry form." }, 400);
    const chunks: Uint8Array[] = [];
    let length = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > 12000) {
        await reader.cancel();
        return reply(
          { message: "Your enquiry is too long. Please shorten the message." },
          413,
        );
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.length;
    }
    raw = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return reply({ message: "Please check your enquiry and try again." }, 400);
  }
  if (raw && typeof raw === "object" && "website" in raw && raw.website)
    return reply(
      {
        message:
          "Your enquiry could not be submitted. Please leave the website field empty.",
      },
      400,
    );
  const result = admissionSchema.safeParse(raw);
  if (!result.success) {
    const errors: Record<string, string> = {};
    result.error.issues.forEach((issue) => {
      errors[String(issue.path[0])] = issue.message;
    });
    return reply(
      { message: "Please check the highlighted fields.", errors },
      400,
    );
  }
  if (
    !env.RESEND_API_KEY ||
    !env.ADMISSIONS_FROM_EMAIL ||
    !env.ADMISSIONS_TO_EMAIL
  )
    return reply(
      {
        message:
          "This sample website is not accepting enquiries yet. Email delivery needs to be connected before an enquiry can be sent. Your enquiry has not been sent.",
      },
      503,
    );
  const data = result.data;
  const lines = [
    `Parent / guardian: ${data.parentName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Class: ${data.grade}`,
    `Enquiry: ${data.enquiryType}`,
    `Message: ${data.message || "No additional message"}`,
    "Consent: Parent / guardian agreed to be contacted about this enquiry.",
  ];
  try {
    const response = await deliver("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.ADMISSIONS_FROM_EMAIL,
        to: [env.ADMISSIONS_TO_EMAIL],
        reply_to: data.email,
        subject: `${data.enquiryType} · ${data.grade} · Oakfield School`,
        text: lines.join("\n\n"),
        html: `<h2>New school enquiry</h2>${lines.map((line) => `<p>${escape(line)}</p>`).join("")}`,
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok)
      return reply(
        {
          message:
            "We couldn’t send your enquiry just now. Please try again later.",
        },
        502,
      );
    const confirmation = (await response.json()) as { id?: unknown };
    if (typeof confirmation.id !== "string" || !confirmation.id)
      return reply(
        {
          message:
            "Email delivery could not be confirmed. Please try again later.",
        },
        502,
      );
    return reply({
      message: "Your enquiry has been sent to the admissions team.",
    });
  } catch {
    return reply(
      {
        message:
          "The email service could not be reached. Please try again later.",
      },
      502,
    );
  }
}
