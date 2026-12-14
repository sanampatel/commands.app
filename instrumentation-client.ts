import * as Sentry from "@sentry/nextjs";

// Browser error tracking via the Sentry SDK, sent to CodingLoop (Sentry-compatible).
// Off unless NEXT_PUBLIC_SENTRY_DSN is set at build time.
const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

if (dsn) {
  Sentry.init({
    dsn,
    tracesSampleRate: 0.1,
    // SDK v11 replaced `sendDefaultPii: false` with `dataCollection`: no IP/user data,
    // cookies or HTTP bodies are sent; headers and query params keep sensitive values filtered.
    dataCollection: { userInfo: false, cookies: false, httpBodies: [] },
  });
}

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
