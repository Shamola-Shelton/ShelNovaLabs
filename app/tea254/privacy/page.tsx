import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Tea254: Kenya Campus Chat | ShelNova Labs",
  description:
    "Privacy Policy for Tea254: Kenya Campus Chat, developed by ShelNova Labs Ltd. How we handle anonymous accounts, campus feeds, confessions, text-only DMs, Anonymous Campus Match, images, push reminders, and account deletion.",
  alternates: { canonical: "/tea254/privacy" },
};

export default function Tea254PrivacyPolicy() {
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
            <Link href="/tea254/terms" className="text-snl-muted hover:text-snl-text transition-colors">
              Terms of Service
            </Link>
            <Link href="/tea254/delete-account" className="text-snl-muted hover:text-snl-text transition-colors">
              Delete Account
            </Link>
            <Link href="/privacy" className="text-snl-muted hover:text-snl-text transition-colors">
              ← All Policies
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
            Privacy Policy
          </h1>
          <p className="text-snl-muted text-sm">Last updated: {updated}</p>
        </div>

        <div className="space-y-10 text-snl-muted leading-relaxed">
          {/* 1. Introduction */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">1. Introduction</h2>
            <p>
              ShelNova Labs Ltd. (&quot;ShelNova Labs&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) develops and operates{" "}
              <span className="text-snl-text font-medium">Tea254: Kenya Campus Chat</span> (&quot;Tea254&quot; or &quot;the App&quot;),
              a social network for Kenyan university and college students aged 18 and over. This Privacy Policy explains what
              information Tea254 collects, how it is processed, how anonymity and safety accountability work together, and how
              you can delete your data.
            </p>
            <p className="mt-3">
              We process personal data in line with the <span className="text-snl-text font-medium">Kenya Data Protection Act, 2019</span>{" "}
              and applicable platform safety policies. By using Tea254, you agree to this Privacy Policy.
            </p>
          </section>

          {/* 2. Information We Collect */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">2. Information We Collect</h2>

            <h3 className="text-snl-text font-semibold mb-2 mt-4">2.1 Anonymous Account &amp; Profile Data</h3>
            <p>
              Tea254 uses <span className="text-snl-text font-medium">Google Firebase Anonymous Authentication</span>. You do
              not need to give us your legal name, phone number, email address, or student ID to join. When you set up your
              profile, we store:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2 mt-3">
              <li>a random Firebase User ID (UID) generated for your install;</li>
              <li>the public <span className="text-snl-text font-medium">@username</span> you reserve and your selected Kenyan campus;</li>
              <li>optional account recovery verifier hash (if you enable recovery; we never store your recovery phrase in plain text);</li>
              <li>your guidelines acceptance timestamp, notification preferences, and account moderation status.</li>
            </ul>

            <h3 className="text-snl-text font-semibold mb-2 mt-4">2.2 Posts, Comments, Polls &amp; Live Contests</h3>
            <p>
              When you post to your campus or 254 All feed, comment, react, vote on 254 Campus Pulse / Comrade Dilemma polls,
              or play live Trivia Clash and The Bluff contests, we store the content you submit, your chosen campus scope,
              reaction/vote records (so votes and reactions are counted once per account), and contest scores/podium entries.
            </p>

            <h3 className="text-snl-text font-semibold mb-2 mt-4">2.3 Anonymous Confessions &amp; Safety Accountability</h3>
            <p>
              When you publish an anonymous confession or anonymous comment, your public post or comment displays{" "}
              <span className="text-snl-text font-medium">Anonymous Comrade</span> and stores no user ID on the public document.
              To prevent abuse, illegal content, and doxxing — and to let you delete your own anonymous posts — our server keeps
              a separate, strictly internal author mapping readable only by authorized safety moderators through an audited
              report-review workflow.
            </p>

            <h3 className="text-snl-text font-semibold mb-2 mt-4">2.4 Images Attached to Feed Posts</h3>
            <p>
              If you attach an image to a feed post, Tea254 compresses it on your device (max 1080 px) and{" "}
              <span className="text-snl-text font-medium">strips EXIF and GPS location metadata</span> before uploading it to
              Cloudflare R2. Images attached to anonymous confessions are stored under anonymous paths so your user ID never
              appears in the image URL.
            </p>

            <h3 className="text-snl-text font-semibold mb-2 mt-4">2.5 Text-Only Direct Messages &amp; Anonymous Campus Match</h3>
            <p>
              Direct Messages (DMs), Message Requests, and Anonymous Campus Match chats are{" "}
              <span className="text-snl-text font-medium">strictly text-only</span> and readable only by the two participants.
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2 mt-3">
              <li>
                In <span className="text-snl-text font-medium">Anonymous Campus Match</span>, participants see only per-session
                aliases (never user IDs or usernames). Your @username is shared only if both participants independently choose
                to reveal.
              </li>
              <li>
                Automated server and security-rule checks block external links, Kenyan phone numbers, email addresses, and
                explicit solicitations inside Anonymous Match chats.
              </li>
              <li>
                Private DM and Match message bodies are <span className="text-snl-text font-medium">never</span> sent to
                analytics or push notification payloads. Authorized moderators can view a bounded excerpt (up to 25 recent
                messages) only when a participant submits a safety report, and every inspection is logged in an immutable audit log.
              </li>
            </ul>

            <h3 className="text-snl-text font-semibold mb-2 mt-4">2.6 Push Notifications, Analytics, Crash Reports &amp; Abuse-Prevention</h3>
            <p>
              If you opt in to notifications (such as 5-minute reminders for live Trivia Clash or The Bluff contests), we store
              your Firebase Cloud Messaging (FCM) device token and notification preferences. We use{" "}
              <span className="text-snl-text font-medium">Google Firebase Analytics</span> and{" "}
              <span className="text-snl-text font-medium">Firebase Crashlytics</span> to measure aggregate feature usage (such
              as screen names, campus cohort, or game type) and diagnose app crashes. Private DM bodies, confession text,
              comment text, usernames, and recovery phrases are <span className="text-snl-text font-medium">never</span> sent
              to Analytics or Crashlytics. To stop bots and spam, our Cloudflare Workers API also processes standard network
              signals (such as IP address for edge rate limiting and Firebase App Check / Turnstile attestation tokens where
              enabled).
            </p>

            <h3 className="text-snl-text font-semibold mb-2 mt-4">2.7 What We Do Not Collect</h3>
            <p>
              Tea254 does not request your contacts, call logs, SMS messages, microphone, precise GPS location, national ID, or
              payment card information.
            </p>
          </section>

          {/* 3. How We Use Information */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">3. How We Use Information</h2>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>To operate campus feeds, 254 Campus Pulse, polls, live contests, Anonymous Match, and text-only DMs.</li>
              <li>To enforce your block list, rate limits, cooldowns, and Community Guidelines.</li>
              <li>To investigate user-filed safety reports and apply moderation actions with full audit trails.</li>
              <li>To deliver opt-in push reminders for scheduled contests and activity you enable in Settings.</li>
              <li>To protect the service against spam, automated abuse, and unauthorized access.</li>
            </ul>
            <p className="mt-3">
              We do not sell, rent, or trade your personal data to advertisers or data brokers.
            </p>
          </section>

          {/* 4. Infrastructure & Service Providers */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">4. Service Providers &amp; Data Transfers</h2>
            <p className="mb-3">Tea254 relies on two core infrastructure providers acting as our data processors:</p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>
                <span className="text-snl-text font-medium">Google Firebase</span> (Firebase Authentication, Cloud Firestore,
                Firebase Cloud Messaging, Firebase Analytics, Firebase Crashlytics, Firebase App Check) for anonymous sign-in,
                real-time data storage, push delivery, aggregate analytics, and crash diagnostics.
              </li>
              <li>
                <span className="text-snl-text font-medium">Cloudflare</span> (Cloudflare Workers, R2 Object Storage, Edge Rate
                Limiting) for our server-authoritative API, compressed post-image storage, and abuse protection.
              </li>
            </ul>
            <p className="mt-3">
              These providers may process data on secure servers outside Kenya. We only disclose data to third parties where
              required by valid Kenyan or applicable law, or to prevent imminent physical harm.
            </p>
          </section>

          {/* 5. Age Requirement (18+) */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">5. Age Requirement (18+ Only)</h2>
            <p>
              Tea254 is strictly intended for adults aged <span className="text-snl-text font-medium">18 and older</span>{" "}
              (university and college students in Kenya). We do not knowingly allow minors under 18 to use Tea254. If we learn
              an account belongs to someone under 18, we will promptly suspend the account and delete its data.
            </p>
          </section>

          {/* 6. Retention & Deletion */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">6. Data Retention &amp; Account Deletion</h2>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>
                <span className="text-snl-text font-medium">Account deletion:</span> You can delete your account immediately in
                the app via <span className="text-snl-text font-medium">Settings → Delete Account</span>, or follow our{" "}
                <Link href="/tea254/delete-account" className="text-snl-accent hover:underline">
                  Account &amp; Data Deletion guide
                </Link>
                . This permanently removes your Firebase Auth record, profile, username reservation, match queue ticket,
                notification preferences, device tokens, and block list.
              </li>
              <li>
                <span className="text-snl-text font-medium">Your posts &amp; comments:</span> You can delete your own posts
                and comments (including anonymous ones) at any time directly in the app.
              </li>
              <li>
                <span className="text-snl-text font-medium">Safety reports &amp; audit logs:</span> Moderation records and
                safety reports may be retained for up to 12 months (or longer if required by law) to prevent repeat abuse and
                maintain safety accountability.
              </li>
            </ul>
          </section>

          {/* 7. Your Rights */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">7. Your Privacy Rights</h2>
            <p>
              Under the Kenya Data Protection Act, 2019 and other applicable laws, you have the right to be informed about how
              your data is used, to access or correct inaccurate data, to object to certain processing, and to request deletion
              of your data. Most controls — deleting posts/comments, managing notification preferences, blocking users, and
              deleting your account — are available instantly in the App. For any other request, contact us below.
            </p>
          </section>

          {/* 8. Security & Changes */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">8. Security &amp; Changes to This Policy</h2>
            <p>
              We protect Tea254 using deny-by-default Firestore security rules, server-authoritative writes through Cloudflare
              Workers, role-based staff custom claims, and immutable moderation audit logs. While we apply strong technical
              safeguards, no online service can guarantee absolute security.
            </p>
            <p className="mt-3">
              We may update this Privacy Policy as Tea254 evolves. The date at the top reflects the latest revision, and
              continued use after an update means you accept the revised policy.
            </p>
          </section>

          {/* 9. Contact */}
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">9. Contact Us</h2>
            <p>For privacy enquiries, safety escalations, or data deletion assistance, contact:</p>
            <div className="mt-4 bg-snl-card border border-snl-border rounded-xl p-5 space-y-1">
              <p className="text-snl-text font-medium">ShelNova Labs Ltd.</p>
              <p>
                Email:{" "}
                <a href="mailto:hello@shelnovalabs.com" className="text-snl-accent hover:underline">
                  hello@shelnovalabs.com
                </a>{" "}
                /{" "}
                <a href="mailto:legal@shelnovalabs.com" className="text-snl-accent hover:underline">
                  legal@shelnovalabs.com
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
            <Link href="/tea254/terms" className="text-snl-muted hover:text-snl-text transition-colors">
              Terms of Service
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
