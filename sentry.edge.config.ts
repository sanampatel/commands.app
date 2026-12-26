import * as Sentry from "@sentry/nextjs";

// Edge runtime error tracking (CodingLoop via the Sentry SDK). Off unless a DSN is set.
const dsn = process.env.SENTRY_DSN || process.env.NEXT_PUBLIC_SENTRY_DSN;

if (dsn) {
  Sentry.init({
    dsn,
    tracesSampleRate: 0.1,
    // SDK v11 replaced `sendDefaultPii: false` with `dataCollection`: no IP/user data,
    // cookies or HTTP bodies are sent; headers and query params keep sensitive values filtered.
    // Headers that can carry the client IP or user name (x-forwarded-for, x-real-ip,
    // x-nf-client-connection-ip, ...) are blanked; User-Agent stays.
    dataCollection: {
      userInfo: false,
      cookies: false,
      httpHeaders: { deny: ["forwarded", "-ip", "remote-", "via", "-user"] },
      httpBodies: [],
    },
  });
}
