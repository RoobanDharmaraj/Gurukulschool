import {
  handleAdmission,
  type AdmissionEnvironment,
} from "../src/server/admissions";
// The build inlines the Next.js static export, so the Worker is a portable single artifact.
// @ts-expect-error This virtual module is supplied by scripts/build-worker.mjs.
import assets from "virtual:school-assets";

type Asset = { type: string; body: string };
type AssetMap = Record<string, Asset>;
const files = assets as AssetMap;
const security = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "X-Frame-Options": "DENY",
};

export default {
  async fetch(request: Request, env: AdmissionEnvironment): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/admissions")
      return handleAdmission(request, env);
    if (request.method !== "GET" && request.method !== "HEAD")
      return new Response("Method not allowed", {
        status: 405,
        headers: { ...security, Allow: "GET, HEAD" },
      });
    let path: string;
    try {
      path = decodeURIComponent(url.pathname);
    } catch {
      return new Response("Bad request", { status: 400, headers: security });
    }
    if (
      !path.startsWith("/") ||
      path.includes("\0") ||
      path.split("/").includes("..")
    )
      return new Response("Bad request", { status: 400, headers: security });
    const direct = files[path];
    if (!direct && !path.endsWith("/") && files[`${path}/index.html`]) {
      url.pathname += "/";
      return Response.redirect(url.toString(), 308);
    }
    const asset = direct || files[`${path}index.html`];
    const resolved = asset || files["/404.html"] || files["/404/index.html"];
    if (!resolved)
      return new Response("Not found", { status: 404, headers: security });
    const bytes =
      request.method === "HEAD"
        ? null
        : Uint8Array.from(atob(resolved.body), (character) =>
            character.charCodeAt(0),
          );
    return new Response(bytes, {
      status: asset ? 200 : 404,
      headers: {
        ...security,
        "Content-Type": resolved.type,
        "Cache-Control":
          asset && path.startsWith("/_next/static/")
            ? "public, max-age=31536000, immutable"
            : "public, max-age=300",
      },
    });
  },
};
