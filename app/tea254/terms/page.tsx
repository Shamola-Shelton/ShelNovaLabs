import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — Tea254: Kenya Campus Chat | ShelNova Labs",
  description:
    "Terms of Service and Community Guidelines for Tea254: Kenya Campus Chat, developed by ShelNova Labs Ltd.",
  alternates: { canonical: "/tea254/terms" },
};

export default function Tea254TermsOfService() {
  const updated = "2 December 2026";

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
              ← Tea254 Privacy Policy
            </Link>
            <Link href="/tea254/delete-account" className="text-snl-muted hover:text-snl-text transition-colors">
              Delete Account
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="mb-10">
          <p className="text-snl-accent text-sm font-medium tracking-widest uppercase mb-3">
            Legal · Tea254: Kenya Campus Chat
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-snl-text mb-3">
            Terms of Service
          </h1>
          <p className="text-snl-muted text-sm">Last updated: {updated}</p>
        </div>

        <div className="space-y-10 text-snl-muted leading-relaxed">
          {/* 1. Acceptance */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">1. Acceptance of Terms</h2>
            <p>
              By downloading, accessing, or using{" "}
              <span className="text-snl-text font-medium">Tea254: Kenya Campus Chat</span> (&quot;Tea254&quot; or &quot;the App&quot;),
              developed and operated by ShelNova Labs Ltd. (&quot;ShelNova Labs&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;),
              you agree to these Terms of Service (&quot;Terms&quot;) and our{" "}
              <Link href="/tea254/privacy" className="text-snl-accent hover:underline">
                Tea254 Privacy Policy
              </Link>
              . If you do not agree, do not use the App.
            </p>
          </section>

          {/* 2. Eligibility */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">2. Eligibility (18+ Only)</h2>
            <p>
              You must be at least <span className="text-snl-text font-medium">18 years old</span> to use Tea254. Tea254 is
              designed for Kenyan university and college communities. By creating a profile or joining Anonymous Campus Match,
              you confirm that you are 18 or older and legally able to agree to these Terms.
            </p>
          </section>

          {/* 3. Accounts & Handles */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">3. Anonymous Accounts &amp; Usernames</h2>
            <p className="mb-3">
              Tea254 signs you in with an anonymous Firebase account and lets you reserve a unique @username and select your
              campus. You agree that:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>you will not choose a username that impersonates another person, university official, or brand;</li>
              <li>you will not put phone numbers, emails, student IDs, or personal data in your username;</li>
              <li>you are responsible for activity from your device and for keeping any optional recovery phrase safe;</li>
              <li>uninstalling the app without recovery enabled may result in losing access to your anonymous account.</li>
            </ul>
          </section>

          {/* 4. Community Guidelines & Prohibited Conduct */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">4. Community Guidelines &amp; Zero-Tolerance Rules</h2>
            <p className="mb-3">
              Tea254 has zero tolerance for abusive or harmful behavior. You agree <span className="text-snl-text font-medium">not</span> to post, send, or promote:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li><span className="text-snl-text font-medium">Doxxing &amp; private info:</span> phone numbers, student IDs, hostel rooms, home addresses, private screenshots, or personal data of others without consent;</li>
              <li><span className="text-snl-text font-medium">Harassment, bullying &amp; defamation:</span> targeted abuse, threats, blackmail, extortion, or false accusations meant to harm another student;</li>
              <li><span className="text-snl-text font-medium">Hate speech &amp; incitement:</span> tribalism, ethnic hatred, discrimination, or incitement to violence;</li>
              <li><span className="text-snl-text font-medium">Sexual exploitation &amp; non-consensual content:</span> sexually explicit material, non-consensual intimate images, solicitation, or any content involving minors (strictly zero tolerance);</li>
              <li><span className="text-snl-text font-medium">Scams, spam &amp; off-platform lures:</span> fraudulent listings, phishing links, pyramid schemes, or circumventing Anonymous Match safety filters;</li>
              <li><span className="text-snl-text font-medium">Platform manipulation:</span> bots, automated scraping, fake votes/scores, multiple accounts to evade bans, or attempts to deanonymize other users.</li>
            </ul>
          </section>

          {/* 5. Anonymous Confessions & Anonymous Match */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">5. Anonymous Features &amp; Accountability</h2>
            <p>
              Anonymous Confessions hide your @username publicly, and Anonymous Campus Match uses temporary session aliases.
              However, anonymity is <span className="text-snl-text font-medium">not</span> immunity from safety enforcement:
              our servers retain internal accountability links so moderators can remove violating content, warn, restrict,
              suspend, or ban accounts that break these Terms when a safety report is filed.
            </p>
          </section>

          {/* 6. Your Content & Licence */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">6. User Content &amp; Licence</h2>
            <p>
              You retain ownership of the posts, comments, and images you create on Tea254. By posting content, you grant
              ShelNova Labs a worldwide, non-exclusive, royalty-free licence to host, compress, display, and moderate that
              content solely to operate and protect Tea254. You confirm that you have the rights to any text or photo you upload.
            </p>
          </section>

          {/* 7. Live Contests (Trivia Clash & The Bluff) */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">7. Live Contests &amp; Leaderboards</h2>
            <p>
              Trivia Clash and The Bluff are timed live campus games graded on our servers. Points, streaks, and podium
              rankings are for campus fun and bragging rights only and carry no cash or monetary value unless explicitly stated
              in official contest rules. We may disqualify or remove entries resulting from exploits, automation, or tampered clients.
            </p>
          </section>

          {/* 8. Moderation, Reporting & Enforcement */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">8. Moderation, Blocking &amp; Account Sanctions</h2>
            <p>
              You can report posts, comments, users, DMs, or Anonymous Match sessions and block any user directly in the App.
              We reserve the right to hide or remove content, issue warnings, restrict posting or messaging, or suspend or
              permanently ban accounts that violate these Terms or endanger the community, without prior notice.
            </p>
          </section>

          {/* 9. Independence from Universities */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">9. Not Affiliated with Any University</h2>
            <p>
              Tea254 is an independent community platform operated by ShelNova Labs Ltd. It is not officially affiliated with,
              endorsed by, or sponsored by the University of Nairobi, Kenyatta University, JKUAT, Strathmore University, USIU-Africa,
              HELB, or any other Kenyan university, college, or government institution.
            </p>
          </section>

          {/* 10. Intellectual Property */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">10. Intellectual Property</h2>
            <p>
              All rights in the Tea254 software, design, branding, 254 Campus Pulse editorial items, contest packs, and logos
              belong to ShelNova Labs Ltd. or its licensors. We grant you a limited, personal, non-exclusive, revocable licence
              to use the App for personal, non-commercial use.
            </p>
          </section>

          {/* 11. Disclaimers & Liability */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">11. Disclaimers &amp; Limitation of Liability</h2>
            <p>
              Tea254 is provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind. Views expressed by
              users in feeds, confessions, polls, DMs, or Match chats belong solely to their authors and do not represent
              ShelNova Labs Ltd. To the maximum extent permitted by law, ShelNova Labs Ltd. is not liable for indirect,
              incidental, special, or consequential damages arising from your use of Tea254 or interactions with other users.
            </p>
          </section>

          {/* 12. Governing Law */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">12. Governing Law &amp; Changes</h2>
            <p>
              These Terms are governed by the laws of the Republic of Kenya. Any disputes will be resolved in the competent
              courts of Nairobi, Kenya. We may revise these Terms from time to time; continued use after the updated date means
              you accept the revised Terms.
            </p>
          </section>

          {/* 13. Contact */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">13. Contact</h2>
            <p>For questions about these Terms, moderation appeals, or safety reports, contact:</p>
            <div className="mt-4 bg-snl-card border border-snl-border rounded-xl p-5 space-y-1">
              <p className="text-snl-text font-medium">ShelNova Labs Ltd.</p>
              <p>
                Email:{" "}
                <a href="mailto:legal@shelnovalabs.com" className="text-snl-accent hover:underline">
                  legal@shelnovalabs.com
                </a>{" "}
                /{" "}
                <a href="mailto:hello@shelnovalabs.com" className="text-snl-accent hover:underline">
                  hello@shelnovalabs.com
                </a>
              </p>
              <p>Website: https://shelnovalabs.com</p>
              <p className="text-xs text-snl-muted pt-2">Nairobi, Kenya</p>
            </div>
          </section>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-snl-border mt-16">
        <div className="max-w-3xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-snl-muted">© {new Date().getFullYear()} ShelNova Labs Ltd.</p>
          <div className="flex items-center gap-4 text-xs">
            <Link href="/tea254/privacy" className="text-snl-muted hover:text-snl-text transition-colors">
              Privacy Policy
            </Link>
            <Link href="/tea254/delete-account" className="text-snl-muted hover:text-snl-text transition-colors">
              Delete Account
            </Link>
            <Link href="/" className="text-snl-muted hover:text-snl-text transition-colors">
              Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
