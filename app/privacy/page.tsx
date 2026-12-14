import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Commands.app collects: analytics and error reports. Searches and favorites stay in your browser.",
  alternates: { canonical: "/privacy" },
};

const link = "text-foreground underline underline-offset-4";

export default function PrivacyPage() {
  return (
    <div className="container py-8 md:py-10">
      <div className="mx-auto max-w-3xl space-y-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Privacy policy</h1>
          <p className="text-muted-foreground">Last updated: 14 December 2026</p>
        </header>

        <div className="text-muted-foreground space-y-8 leading-relaxed [&_h2]:text-foreground [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-semibold [&_p+p]:mt-3">
          <section>
            <p>
              {siteConfig.name} is a free, open-source command line cheat sheet. There are no accounts, and we don&apos;t
              sell or share your information with anyone for marketing.
            </p>
          </section>

          <section>
            <h2>Search, favorites and settings</h2>
            <p>
              Search runs in your browser: the command list is downloaded with the page and filtered on your device. What
              you type and the category you pick are added to the page address (for example <code>?q=rebase</code>) so you
              can share or bookmark a search, which means our analytics can see them.
            </p>
            <p>
              Your favorites and your light or dark theme are saved in your browser&apos;s local storage. They never leave
              your device, and clearing your browser data removes them. Copying, downloading or printing a command also
              happens in your browser.
            </p>
          </section>

          <section>
            <h2>Analytics</h2>
            <p>We use two analytics services to see how many people visit and which pages they use:</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-foreground">Invoker</strong>, a privacy-friendly analytics service. It records the
                page you view, its title, the site that sent you here, your screen size, and the outside links you click. It
                sets no cookies.
              </li>
              <li>
                <strong className="text-foreground">Google Analytics 4</strong>, which sets cookies (named{" "}
                <code>_ga</code>) to recognise repeat visits and records the pages you view (including the full page
                address), your approximate location (worked out from your IP address) and your device and browser. It runs
                only on the live site. Google handles this data under its own privacy policy. You can turn it off with
                Google&apos;s{" "}
                <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noreferrer" className={link}>
                  opt-out browser add-on
                </a>{" "}
                or by blocking cookies in your browser.
              </li>
            </ul>
          </section>

          <section>
            <h2>Error reports</h2>
            <p>
              If something breaks, in your browser or on our server, an error report goes to CodingLoop (codingloop.com),
              our error-tracking service, so we can fix it. A report contains the error message, where in the code it
              happened, your browser and device, and the page address. Timing data for a sample of page loads is sent too.
              Sending IP addresses, cookies and request contents with these reports is turned off.
            </p>
          </section>

          <section>
            <h2>Hosting</h2>
            <p>
              Our hosting provider keeps standard server logs (such as IP address, browser and pages requested) to run and
              protect the site. Fonts are served from this site, not from Google.
            </p>
          </section>

          <section>
            <h2>Contact</h2>
            <p>
              Questions about this policy? Open an issue on{" "}
              <a href={`${siteConfig.repo}/issues`} target="_blank" rel="noreferrer" className={link}>
                GitHub
              </a>
              . Issues are public, so please don&apos;t include personal details there. If we change this policy, we will
              update this page and the date at the top.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
