import { createServer } from "node:http";
import { parseEnv } from "node:util";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import next from "next";
import {
  handleAdmission,
  type AdmissionEnvironment,
} from "../src/server/admissions";

try {
  const parsed = parseEnv(await readFile(".env.local", "utf8"));
  for (const [key, value] of Object.entries(parsed))
    if (!process.env[key]) process.env[key] = value;
} catch {
  /* Local environment file is optional. */
}
const production = process.argv.includes("--production");
const port = Number(process.env.PORT || 3000);
const host = "127.0.0.1";
const app = production ? null : next({ dev: true, hostname: host, port });
if (app) await app.prepare();
const handler = app?.getRequestHandler();
const worker = production
  ? ((await import(pathToFileURL(resolve("dist/server/index.js")).href))
      .default as {
      fetch: (request: Request, env: AdmissionEnvironment) => Promise<Response>;
    })
  : null;
const admissionEnvironment: AdmissionEnvironment = {
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  ADMISSIONS_FROM_EMAIL: process.env.ADMISSIONS_FROM_EMAIL,
  ADMISSIONS_TO_EMAIL: process.env.ADMISSIONS_TO_EMAIL,
};

const server = createServer(async (incoming, outgoing) => {
  const pathname = new URL(
    incoming.url || "/",
    `http://${incoming.headers.host || `${host}:${port}`}`,
  ).pathname;
  if (!production && pathname !== "/api/admissions")
    return handler!(incoming, outgoing);
  try {
    const chunks: Buffer[] = [];
    let size = 0;
    for await (const chunk of incoming) {
      size += chunk.length;
      if (size > 12000) {
        outgoing.writeHead(413, { "Content-Type": "application/json" });
        outgoing.end(JSON.stringify({ message: "Your enquiry is too long." }));
        return;
      }
      chunks.push(Buffer.from(chunk));
    }
    const method = incoming.method || "GET";
    const headers = new Headers();
    for (const [key, value] of Object.entries(incoming.headers)) {
      if (Array.isArray(value))
        value.forEach((item) => headers.append(key, item));
      else if (value) headers.set(key, value);
    }
    const request = new Request(
      `http://${incoming.headers.host || `${host}:${port}`}${incoming.url || "/"}`,
      {
        method,
        headers,
        body:
          method === "GET" || method === "HEAD"
            ? undefined
            : new Uint8Array(Buffer.concat(chunks)),
      },
    );
    const response = production
      ? await worker!.fetch(request, admissionEnvironment)
      : await handleAdmission(request, admissionEnvironment);
    outgoing.writeHead(response.status, Object.fromEntries(response.headers));
    outgoing.end(Buffer.from(await response.arrayBuffer()));
  } catch {
    outgoing.writeHead(500, { "Content-Type": "application/json" });
    outgoing.end(
      JSON.stringify({ message: "Something went wrong. Please try again." }),
    );
  }
});
server.listen(port, host, () =>
  console.log(
    `\nOakfield School ${production ? "production" : "development"} preview\nLocal: http://${host}:${port}\n`,
  ),
);
for (const signal of ["SIGINT", "SIGTERM"] as const)
  process.on(signal, () => {
    server.close();
    void app?.close().then(() => process.exit());
    if (!app) process.exit();
  });
