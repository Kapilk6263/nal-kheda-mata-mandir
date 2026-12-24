import { createFileRoute } from "@tanstack/react-router";
import { Redis } from "@upstash/redis";

const redis = Redis.fromEnv();

const COUNT_KEY = "havan:total_page_views";
const UNIQUE_SET_KEY = "havan:unique_visitors";
const VISITOR_COOKIE = "havan_visitor_id";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function getCookie(request: Request, name: string): string | null {
  const cookieHeader = request.headers.get("cookie");
  if (!cookieHeader) return null;

  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    if (key === name) {
      return part.slice(idx + 1).trim();
    }
  }
  return null;
}

function isHttpsRequest(request: Request): boolean {
  const forwardedProto = request.headers.get("x-forwarded-proto");
  if (forwardedProto) {
    return forwardedProto.split(",")[0]?.trim() === "https";
  }
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return false;
  }
}

function buildVisitorCookieHeader(visitorId: string, request: Request): string {
  const parts = [
    `${VISITOR_COOKIE}=${visitorId}`,
    `Max-Age=${COOKIE_MAX_AGE}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
  ];
  if (isHttpsRequest(request)) {
    parts.push("Secure");
  }
  return parts.join("; ");
}

export const Route = createFileRoute("/api/havan-visitor-count")({
  server: {
    handlers: {
      // Called for first-time visitors — increments only once per unique visitor ID
      POST: async ({ request }) => {
        try {
          const existingCookie = getCookie(request, VISITOR_COOKIE);
          const hasValidCookie =
            existingCookie !== null && UUID_PATTERN.test(existingCookie);
          const visitorId = hasValidCookie
            ? existingCookie
            : crypto.randomUUID();

          const added = await redis.sadd(UNIQUE_SET_KEY, visitorId);
          const count =
            added === 1
              ? await redis.incr(COUNT_KEY)
              : ((await redis.get<number>(COUNT_KEY)) ?? 0);

          const headers = new Headers({
            "Cache-Control": "no-store",
          });
          if (!hasValidCookie) {
            headers.append(
              "Set-Cookie",
              buildVisitorCookieHeader(visitorId, request),
            );
          }

          return Response.json({ count }, { headers });
        } catch (error) {
          console.error("Havan visitor counter error:", error);
          return Response.json({ error: "failed" }, { status: 500 });
        }
      },
      // Called for returning visitors — reads without incrementing
      GET: async () => {
        try {
          const count = (await redis.get<number>(COUNT_KEY)) ?? 0;
          return Response.json(
            { count },
            { headers: { "Cache-Control": "no-store" } },
          );
        } catch (error) {
          console.error("Havan visitor counter error:", error);
          return Response.json({ error: "failed" }, { status: 500 });
        }
      },
    },
  },
});
