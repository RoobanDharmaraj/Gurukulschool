import { test } from "node:test";
import assert from "node:assert/strict";
import { handleAdmission } from "../src/server/admissions";

const valid = {
  parentName: "Example Parent",
  email: "parent@example.com",
  phone: "+91 98765 43210",
  grade: "LKG",
  enquiryType: "Admission enquiry",
  message: "Please share the admission details.",
  consent: true,
  website: "",
};
const env = {
  RESEND_API_KEY: "test-key",
  ADMISSIONS_FROM_EMAIL: "school@example.com",
  ADMISSIONS_TO_EMAIL: "admissions@example.com",
};
const request = (data: unknown = valid, origin = "https://school.example") =>
  new Request("https://school.example/api/admissions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: origin },
    body: JSON.stringify(data),
  });

test("unconfigured delivery never reports a successful submission", async () => {
  const response = await handleAdmission(request(), {});
  assert.equal(response.status, 503);
  assert.match((await response.json()).message, /has not been sent/);
});
test("invalid fields and missing consent are rejected before delivery", async () => {
  let delivered = false;
  const response = await handleAdmission(
    request({ ...valid, email: "invalid", consent: false }),
    env,
    async () => {
      delivered = true;
      return Response.json({ id: "unused" });
    },
  );
  assert.equal(response.status, 400);
  assert.equal(delivered, false);
  const data = await response.json();
  assert.ok(data.errors.email);
  assert.ok(data.errors.consent);
});
test("third-party origins are rejected", async () => {
  assert.equal(
    (await handleAdmission(request(valid, "https://other.example"), env))
      .status,
    403,
  );
});
test("honeypot submissions are rejected", async () => {
  assert.equal(
    (await handleAdmission(request({ ...valid, website: "spam" }), env)).status,
    400,
  );
});
test("provider failures never report success", async () => {
  const response = await handleAdmission(
    request(),
    env,
    async () => new Response("unavailable", { status: 503 }),
  );
  assert.equal(response.status, 502);
});
test("success requires a provider confirmation and sends escaped content", async () => {
  let email: Record<string, string> = {};
  const response = await handleAdmission(
    request({ ...valid, message: "<script>bad()</script>" }),
    env,
    async (_url, init) => {
      email = JSON.parse(String(init?.body));
      return Response.json({ id: "email-confirmation" });
    },
  );
  assert.equal(response.status, 200);
  assert.equal(email.reply_to, valid.email);
  assert.ok(email.html.includes("&lt;script&gt;"));
  assert.ok(!email.html.includes("<script>"));
});
test("an unconfirmed provider response is treated as a delivery failure", async () => {
  assert.equal(
    (await handleAdmission(request(), env, async () => Response.json({})))
      .status,
    502,
  );
});
test("scholarship enquiries retain their category when sent to admissions", async () => {
  let subject: string | undefined;
  const response = await handleAdmission(
    request({ ...valid, grade: "Class 6", enquiryType: "Scholarship enquiry" }),
    env,
    async (_url, init) => {
      ({ subject } = JSON.parse(String(init?.body)));
      return Response.json({ id: "email-confirmation" });
    },
  );
  assert.equal(response.status, 200);
  assert.equal(subject, "Scholarship enquiry · Class 6 · Gurukul School");
});
test("oversized and malformed requests are rejected", async () => {
  assert.equal(
    (
      await handleAdmission(
        request({ ...valid, message: "x".repeat(13000) }),
        env,
      )
    ).status,
    413,
  );
  const malformed = new Request("https://school.example/api/admissions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{",
  });
  assert.equal((await handleAdmission(malformed, env)).status, 400);
});
