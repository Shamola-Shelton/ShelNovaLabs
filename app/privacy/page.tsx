import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — ShelNova Labs",
  description: "Privacy Policy for ShelNova Labs Ltd. and its products.",
};

export default function PrivacyPolicy() {
  const updated = "25 May 2025";

  return (
    <div data-snl-legal className="min-h-screen bg-snl-bg text-snl-text">
      {/* Top bar */}
      <div className="border-b border-snl-border">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="font-heading font-bold text-lg tracking-tight"
          >
            Shel<span className="text-snl-violet">Nova</span> Labs
          </Link>
          <Link
            href="/"
            className="text-snl-muted hover:text-snl-text text-sm transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="mb-10">
          <p className="text-snl-violet text-sm font-medium tracking-widest uppercase mb-3">
            Legal
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-snl-text mb-3">
            Privacy Policy
          </h1>
          <p className="text-snl-muted text-sm">
            Last updated: {updated}
          </p>
        </div>

        <div className="space-y-10 text-snl-muted leading-relaxed">

          <section className="bg-snl-card border border-snl-border rounded-xl p-6 mb-8">
            <h2 className="font-heading text-lg font-bold text-snl-text mb-3">
              App-Specific Privacy Policies
            </h2>
            <p className="text-sm text-snl-muted mb-4">
              For detailed data handling, account deletion, and safety disclosures for our individual mobile applications, please select a product:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link
                href="/apps/bettips/privacy"
                className="block p-4 border border-snl-border rounded-lg bg-snl-bg hover:border-snl-violet transition-colors group"
              >
                <p className="text-snl-text font-bold group-hover:text-snl-violet transition-colors">
                  Bet Tips →
                </p>
                <p className="text-xs text-snl-muted mt-1">
                  Privacy policy, data deletion, terms and publisher details for Bet Tips.
                </p>
              </Link>
              <Link
                href="/apps/ludo-heist/privacy"
                className="block p-4 border border-snl-border rounded-lg bg-snl-bg hover:border-snl-violet transition-colors group"
              >
                <p className="text-snl-text font-bold group-hover:text-snl-violet transition-colors">
                  Ludo: Heist — Battle Royale →
                </p>
                <p className="text-xs text-snl-muted mt-1">
                  Privacy policy, online play, Google sign-in, purchases, opt-in diagnostics, AdMob disclosures, terms, and data deletion for Ludo: Heist.
                </p>
              </Link>
              <Link
                href="/sancta/privacy"
                className="block p-4 border border-snl-border rounded-lg bg-snl-bg hover:border-snl-violet transition-colors group"
              >
                <p className="text-snl-text font-bold group-hover:text-snl-violet transition-colors">
                  Sancta: Catholic Prayer &amp; Bible →
                </p>
                <p className="text-xs text-snl-muted mt-1">
                  Privacy policy, data collection, and account deletion procedures for Sancta.
                </p>
              </Link>
              <Link
                href="/sda/privacy"
                className="block p-4 border border-snl-border rounded-lg bg-snl-bg hover:border-snl-violet transition-colors group"
              >
                <p className="text-snl-text font-bold group-hover:text-snl-violet transition-colors">
                  SDA Worship and Hymnal →
                </p>
                <p className="text-xs text-snl-muted mt-1">
                  Privacy policy, terms, and data deletion for the SDA Worship and Hymnal app.
                </p>
              </Link>
              <Link
                href="/privacy/biblewise"
                className="block p-4 border border-snl-border rounded-lg bg-snl-bg hover:border-snl-violet transition-colors group"
              >
                <p className="text-snl-text font-bold group-hover:text-snl-violet transition-colors">
                  BibleWise: AI Bible Study →
                </p>
                <p className="text-xs text-snl-muted mt-1">
                  Privacy policy, AI coach data, and user rights for BibleWise.
                </p>
              </Link>
              <Link
                href="/etymon/privacy"
                className="block p-4 border border-snl-border rounded-lg bg-snl-bg hover:border-snl-violet transition-colors group"
              >
                <p className="text-snl-text font-bold group-hover:text-snl-violet transition-colors">
                  Etymon: Word Puzzle Battle →
                </p>
                <p className="text-xs text-snl-muted mt-1">
                  Privacy policy, terms, AdMob disclosures, and online play data for Etymon.
                </p>
              </Link>
              <Link
                href="/wordnova/privacy"
                className="block p-4 border border-snl-border rounded-lg bg-snl-bg hover:border-snl-violet transition-colors group"
              >
                <p className="text-snl-text font-bold group-hover:text-snl-violet transition-colors">
                  WordNova: Cosmic Word Puzzles →
                </p>
                <p className="text-xs text-snl-muted mt-1">
                  Privacy policy, AdMob disclosures, and leaderboard data handling for WordNova.
                </p>
              </Link>
              <Link
                href="/wash-rush/privacy"
                className="block p-4 border border-snl-border rounded-lg bg-snl-bg hover:border-snl-violet transition-colors group"
              >
                <p className="text-snl-text font-bold group-hover:text-snl-violet transition-colors">
                  Wash Rush: Car Wash Tycoon →
                </p>
                <p className="text-xs text-snl-muted mt-1">
                  Privacy policy, AdMob advertising disclosures, and terms for Wash Rush: Car Wash Tycoon.
                </p>
              </Link>
              <Link
                href="/apps/cargo-jam/privacy"
                className="block p-4 border border-snl-border rounded-lg bg-snl-bg hover:border-snl-violet transition-colors group"
              >
                <p className="text-snl-text font-bold group-hover:text-snl-violet transition-colors">
                  Cargo Jam: Color Sort Puzzle →
                </p>
                <p className="text-xs text-snl-muted mt-1">
                  Privacy policy, Firebase analytics and crash reports, AdMob disclosures, and terms for Cargo Jam.
                </p>
              </Link>
              <Link
                href="/apps/tidy-garden/privacy"
                className="block p-4 border border-snl-border rounded-lg bg-snl-bg hover:border-snl-violet transition-colors group"
              >
                <p className="text-snl-text font-bold group-hover:text-snl-violet transition-colors">
                  Tidy Garden: Arrange &amp; Sort →
                </p>
                <p className="text-xs text-snl-muted mt-1">
                  Privacy policy, Firebase statistics, AdMob disclosures, purchases and data deletion for Tidy Garden.
                </p>
              </Link>
              <Link
                href="/ai-interview/privacy"
                className="block p-4 border border-snl-border rounded-lg bg-snl-bg hover:border-snl-violet transition-colors group"
              >
                <p className="text-snl-text font-bold group-hover:text-snl-violet transition-colors">
                  AI Interview: Practice with AI →
                </p>
                <p className="text-xs text-snl-muted mt-1">
                  Privacy policy, terms, AI processing, subscriptions, and data deletion for AI Interview.
                </p>
              </Link>
              <Link
                href="/jobfind/privacy"
                className="block p-4 border border-snl-border rounded-lg bg-snl-bg hover:border-snl-violet transition-colors group"
              >
                <p className="text-snl-text font-bold group-hover:text-snl-violet transition-colors">
                  Jobfind: AI Job Search &amp; CV Assistant →
                </p>
                <p className="text-xs text-snl-muted mt-1">
                  Privacy policy, terms, AI processing, AdMob disclosures, and account deletion for Jobfind.
                </p>
              </Link>
              <Link
                href="/pupgrid/privacy"
                className="block p-4 border border-snl-border rounded-lg bg-snl-bg hover:border-snl-violet transition-colors group"
              >
                <p className="text-snl-text font-bold group-hover:text-snl-violet transition-colors">
                  PupGrid: Puppy Sudoku →
                </p>
                <p className="text-xs text-snl-muted mt-1">
                  Privacy policy, leaderboard and analytics data, AdMob disclosures, and terms for PupGrid.
                </p>
              </Link>
              <Link
                href="/us-citizenship-test/privacy"
                className="block p-4 border border-snl-border rounded-lg bg-snl-bg hover:border-snl-violet transition-colors group"
              >
                <p className="text-snl-text font-bold group-hover:text-snl-violet transition-colors">
                  US Citizenship Test 2026 →
                </p>
                <p className="text-xs text-snl-muted mt-1">
                  Privacy policy, speech recognition and analytics data, Pass Pack purchase, and terms for US Citizenship Test 2026.
                </p>
              </Link>
              <Link
                href="/tea254/privacy"
                className="block p-4 border border-snl-border rounded-lg bg-snl-bg hover:border-snl-violet transition-colors group"
              >
                <p className="text-snl-text font-bold group-hover:text-snl-violet transition-colors">
                  Tea254: Kenya Campus Chat →
                </p>
                <p className="text-xs text-snl-muted mt-1">
                  Privacy policy, anonymous accounts, confessions, Anonymous Match safety, terms, and account deletion for Tea254.
                </p>
              </Link>
              <Link
                href="/apps/njia/privacy"
                className="block p-4 border border-snl-border rounded-lg bg-snl-bg hover:border-snl-violet transition-colors group"
              >
                <p className="text-snl-text font-bold group-hover:text-snl-violet transition-colors">
                  Njia: KCSE Cluster Points →
                </p>
                <p className="text-xs text-snl-muted mt-1">
                  Privacy policy, on-device grades, data updates, AdMob disclosures, and terms for Njia.
                </p>
              </Link>
              <Link
                href="/apps/rebus-puzzle/privacy"
                className="block p-4 border border-snl-border rounded-lg bg-snl-bg hover:border-snl-violet transition-colors group"
              >
                <p className="text-snl-text font-bold group-hover:text-snl-violet transition-colors">
                  Rebus Puzzle →
                </p>
                <p className="text-xs text-snl-muted mt-1">
                  Privacy policy, on-device progress, AdMob disclosures, and terms for Rebus Puzzle.
                </p>
              </Link>
              <Link
                href="/apps/borderline/privacy"
                className="block p-4 border border-snl-border rounded-lg bg-snl-bg hover:border-snl-violet transition-colors group"
              >
                <p className="text-snl-text font-bold group-hover:text-snl-violet transition-colors">
                  Borderline: Guess the Country →
                </p>
                <p className="text-xs text-snl-muted mt-1">
                  Privacy policy, local reminders, AdMob disclosures, and terms for Borderline.
                </p>
              </Link>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">
              1. Introduction
            </h2>
            <p>
              ShelNova Labs Ltd. (&quot;ShelNova Labs&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is
              committed to protecting your personal information. This Privacy
              Policy explains what information we collect, how we use it, and
              your rights in relation to it. It applies to this website
              (shelnovalabs.com) and all products developed by ShelNova Labs,
              including Sancta, BibleWise, Kadi Classic, JiraniFy, and Gist &amp; Gain.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">
              2. Information We Collect
            </h2>
            <p className="mb-3">
              We collect information only when you voluntarily provide it to us.
              This includes:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>
                <span className="text-snl-text font-medium">Contact information</span> — name and email address submitted via our
                contact form.
              </li>
              <li>
                <span className="text-snl-text font-medium">Message content</span> — the content of any message you send us
                through our contact form.
              </li>
              <li>
                <span className="text-snl-text font-medium">App-specific data</span> — data collected within our individual
                apps (e.g. game progress, account details) is governed by each
                app&apos;s own privacy notice.
              </li>
            </ul>
            <p className="mt-3">
              This website does not currently use tracking cookies, third-party
              analytics scripts, or advertising technologies.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">
              3. How We Use Your Information
            </h2>
            <p className="mb-3">
              Information you provide through the contact form is used solely to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Respond to your enquiry or message.</li>
              <li>Provide support in relation to our products.</li>
              <li>Follow up on partnership or business enquiries.</li>
            </ul>
            <p className="mt-3">
              We do not sell, rent, or trade your personal information to any
              third party.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">
              4. Data Storage and Security
            </h2>
            <p>
              Messages submitted via our contact form are delivered directly to
              our team email inbox and are not stored on any external server by
              this website. We take reasonable precautions to protect your
              information from unauthorised access, however no method of
              electronic transmission is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">
              5. Third-Party Services
            </h2>
            <p className="mb-3">
              This website is hosted on{" "}
              <a
                href="https://vercel.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-snl-violet hover:underline"
              >
                Vercel
              </a>
              . Vercel may collect standard server logs (IP address, browser
              type, pages visited) as part of their infrastructure. Please refer
              to Vercel&apos;s Privacy Policy for details.
            </p>
            <p>
              Our individual apps may integrate additional third-party services
              (e.g. app store platforms, payment providers). These are disclosed
              within each app&apos;s respective privacy notice.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">
              6. Children&apos;s Privacy
            </h2>
            <p>
              Our website and services are not directed at children under the age
              of 13. We do not knowingly collect personal information from
              children. If you believe a child has provided us with personal
              information, please contact us and we will delete it promptly.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">
              7. Your Rights
            </h2>
            <p className="mb-3">
              Depending on your location, you may have the right to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Access the personal data we hold about you.</li>
              <li>Request correction of inaccurate data.</li>
              <li>Request deletion of your personal data.</li>
              <li>Object to or restrict how we process your data.</li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, contact us at{" "}
              <a
                href="mailto:hello@shelnovalabs.com"
                className="text-snl-violet hover:underline"
              >
                hello@shelnovalabs.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">
              8. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. When we do,
              we will revise the &quot;Last updated&quot; date at the top of this page. We
              encourage you to review this policy periodically. Continued use of
              our website or products after changes are posted constitutes your
              acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">
              9. Contact Us
            </h2>
            <p>
              If you have any questions about this Privacy Policy or how we
              handle your data, please reach out to us:
            </p>
            <div className="mt-4 bg-snl-card border border-snl-border rounded-xl p-5 space-y-1">
              <p className="text-snl-text font-medium">ShelNova Labs Ltd.</p>
              <p>
                Email:{" "}
                <a
                  href="mailto:hello@shelnovalabs.com"
                  className="text-snl-violet hover:underline"
                >
                  hello@shelnovalabs.com
                </a>
              </p>
              <p>Website: shelnovalabs.com</p>
            </div>
          </section>

        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-snl-border mt-16">
        <div className="max-w-3xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-snl-muted text-xs">
            © {new Date().getFullYear()} ShelNova Labs Ltd. All rights reserved.
          </p>
          <Link href="/" className="text-snl-muted hover:text-snl-text text-xs transition-colors">
            shelnovalabs.com
          </Link>
        </div>
      </div>
    </div>
  );
}
