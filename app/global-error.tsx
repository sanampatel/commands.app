"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

// Last-resort error page when the root layout itself fails; reports the error to CodingLoop.
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", maxWidth: 420, margin: "15vh auto", padding: 16, textAlign: "center" }}>
        <h1>Something went wrong</h1>
        <p>The page failed to load. Try again in a moment.</p>
        {/* A full page load, since the app shell itself failed. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/">Go to the home page</a>
      </body>
    </html>
  );
}
