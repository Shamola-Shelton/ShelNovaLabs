import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Child Safety Standards (CSAE Policy) — Tea254: Kenya Campus Chat | ShelNova Labs",
  description:
    "Published Child Safety Standards and zero-tolerance policy against Child Sexual Abuse and Exploitation (CSAE) and CSAM for Tea254: Kenya Campus Chat, developed by ShelNova Labs Ltd.",
  alternates: { canonical: "/tea254/child-safety" },
};

export default function Tea254ChildSafety() {
  const updated = "3 December 2026";

  return (
    <div data-snl-legal className="min-h-screen bg-snl-bg text-snl-text">
      {/* Top bar */}
      <div className="border-b border-snl-border">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-heading font-bold text-lg tracking-tight">
            Shel<span className="text-snl-accent">Nova</span> Labs
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/tea254/privacy" className="text-snl-muted hover:text-snl-text transition-colors">
              Privacy Policy
            </Link>
            <Link href="/tea254/terms" className="text-snl-muted hover:text-snl-text transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="mb-10">
          <p className="text-snl-accent text-sm font-medium tracking-widest uppercase mb-3">
            Child Safety Standards · Tea254: Kenya Campus Chat
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-snl-text mb-3">
            Standards Against Child Sexual Abuse &amp; Exploitation (CSAE)
          </h1>
          <p className="text-snl-muted text-sm">
            Developer: ShelNova Labs Ltd. · Package: <code>com.tea254.tea254</code> · Last updated: {updated}
          </p>
        </div>

        <div className="space-y-10 text-snl-muted leading-relaxed">
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">1. Zero-Tolerance Commitment</h2>
            <p>
              ShelNova Labs Ltd. maintains a strict, zero-tolerance policy against{" "}
              <span className="text-snl-text font-medium">Child Sexual Abuse and Exploitation (CSAE)</span> and{" "}
              <span className="text-snl-text font-medium">Child Sexual Abuse Material (CSAM)</span> on{" "}
              <span className="text-snl-text font-medium">Tea254: Kenya Campus Chat</span>. Tea254 is strictly intended
              for adult university students aged <span className="text-snl-text font-medium">18 and over</span>. Any
              attempt to exploit, groom, solicit, endanger, or share abusive material involving minors is strictly
              prohibited and results in immediate permanent removal and referral to legal authorities.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">2. Strictly Prohibited Conduct</h2>
            <p className="mb-3">The following content and behaviors are strictly forbidden across all Tea254 features (Campus Feed, Confessions, Comments, Direct Messages, and 18+ Campus Match):</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Creating, uploading, sharing, requesting, or linking to Child Sexual Abuse Material (CSAM) or sexualized depictions of anyone under 18.</li>
              <li>Grooming, luring, sextortion, trafficking, or sexual solicitation of minors.</li>
              <li>Sharing phone numbers, external links, or off-platform handles to solicit or coerce minors.</li>
              <li>Misrepresenting age to gain access to Tea254 or facilitating underage access to 18+ Campus Match.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">3. Built-In Technical &amp; Product Safeguards</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <span className="text-snl-text font-medium">18+ Age Gate &amp; Safe Chat Pledge:</span> Tea254 is
                restricted to users aged 18+. Anonymous Campus Match requires explicit acceptance of the 18+ Safe Chat
                Pledge before entering any queue.
              </li>
              <li>
                <span className="text-snl-text font-medium">Text-Only Match &amp; Automated Safety Filters:</span>{" "}
                Anonymous Campus Match is strictly text-only (no image or file sharing) and enforces real-time filters
                blocking URLs, phone numbers, and explicit solicitations.
              </li>
              <li>
                <span className="text-snl-text font-medium">Anonymous Accountability for Moderation:</span> While
                anonymous confessions and Match sessions hide identities from other users, every account remains
                internally linked in server-only moderation records so safety staff can immediately ban bad actors.
              </li>
              <li>
                <span className="text-snl-text font-medium">Request-Based DMs &amp; One-Tap Block:</span> Private
                messaging requires recipient acceptance; users can decline, block, or report any account in one tap.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">4. In-App Reporting &amp; Response</h2>
            <p className="mb-4">
              Every post, comment, Direct Message thread, and anonymous Campus Match session includes an in-app{" "}
              <span className="text-snl-text font-medium">Report</span> button (accessible via the{" "}
              <span className="text-snl-text font-medium">⋮</span> menu or safety shield icon):
            </p>
            <div className="bg-snl-card border border-snl-border rounded-xl p-6 space-y-3">
              <div className="flex items-start gap-3">
                <span className="bg-snl-accent/20 text-snl-accent font-bold rounded-full w-7 h-7 flex items-center justify-center text-sm shrink-0 mt-0.5">1</span>
                <p className="text-snl-text">Tap <span className="font-semibold">Report</span> on any post, comment, DM, or Match session.</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="bg-snl-accent/20 text-snl-accent font-bold rounded-full w-7 h-7 flex items-center justify-center text-sm shrink-0 mt-0.5">2</span>
                <p className="text-snl-text">Select the violation category and submit optional context. Reporting a Match session immediately disconnects and permanently blocks the peer.</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="bg-snl-accent/20 text-snl-accent font-bold rounded-full w-7 h-7 flex items-center justify-center text-sm shrink-0 mt-0.5">3</span>
                <p className="text-snl-text">Reports are prioritized in our Staff Safety &amp; Moderation Console for urgent review, content removal, and permanent account banning.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">5. Legal Compliance &amp; Reporting to Authorities</h2>
            <p>
              When ShelNova Labs Ltd. obtains actual knowledge of confirmed CSAM or CSAE on Tea254, we immediately
              remove the content, permanently terminate the offending account(s), preserve relevant metadata as required
              by law, and report the incident to the{" "}
              <span className="text-snl-text font-medium">National Center for Missing &amp; Exploited Children (NCMEC)</span>{" "}
              and appropriate Kenyan law enforcement and child protection authorities in compliance with the Children
              Act (Kenya), the Computer Misuse and Cybercrimes Act, and applicable international child safety laws.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">6. Designated Child Safety Contact</h2>
            <p className="mb-4">
              For urgent CSAE/CSAM reports, law enforcement inquiries, or child safety compliance questions regarding
              Tea254, contact our designated Child Safety Officer directly:
            </p>
            <div className="bg-snl-card border border-snl-border rounded-xl p-6 space-y-2">
              <p className="text-snl-text font-medium">ShelNova Labs Ltd. — Child Safety &amp; Trust Team</p>
              <p>
                Email:{" "}
                <a
                  href="mailto:hello@shelnovalabs.com?subject=Tea254%20Child%20Safety%20%2F%20CSAE%20Report"
                  className="text-snl-accent hover:underline font-semibold"
                >
                  hello@shelnovalabs.com
                </a>
              </p>
              <p className="text-sm">
                Related policies:{" "}
                <Link href="/tea254/privacy" className="text-snl-accent hover:underline">Privacy Policy</Link>
                {" · "}
                <Link href="/tea254/terms" className="text-snl-accent hover:underline">Terms of Service</Link>
                {" · "}
                <Link href="/tea254/delete-account" className="text-snl-accent hover:underline">Account Deletion</Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
