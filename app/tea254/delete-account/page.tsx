import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Account & Data Deletion — Tea254: Kenya Campus Chat | ShelNova Labs",
  description:
    "How to delete your Tea254: Kenya Campus Chat account and associated data in-app or by request, developed by ShelNova Labs Ltd.",
  alternates: { canonical: "/tea254/delete-account" },
};

export default function Tea254DeleteAccount() {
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
            Data Safety · Tea254: Kenya Campus Chat
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-snl-text mb-3">
            Account &amp; Data Deletion
          </h1>
          <p className="text-snl-muted text-sm">Last updated: {updated}</p>
        </div>

        <div className="space-y-10 text-snl-muted leading-relaxed">
          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">1. Overview</h2>
            <p>
              ShelNova Labs Ltd. gives you full control over your account and data in{" "}
              <span className="text-snl-text font-medium">Tea254: Kenya Campus Chat</span>. You can delete your account
              immediately from inside the App or request deletion via email if you have already uninstalled the App.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">2. Delete Your Account In-App (Instant)</h2>
            <p className="mb-4">
              If Tea254 is installed on your device, account deletion happens immediately:
            </p>
            <div className="bg-snl-card border border-snl-border rounded-xl p-6 space-y-3">
              <div className="flex items-start gap-3">
                <span className="bg-snl-accent/20 text-snl-accent font-bold rounded-full w-7 h-7 flex items-center justify-center text-sm shrink-0 mt-0.5">1</span>
                <p className="text-snl-text">Open <span className="font-semibold">Tea254</span> on your phone.</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="bg-snl-accent/20 text-snl-accent font-bold rounded-full w-7 h-7 flex items-center justify-center text-sm shrink-0 mt-0.5">2</span>
                <p className="text-snl-text">Open your <span className="font-semibold">Profile / Settings</span> screen.</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="bg-snl-accent/20 text-snl-accent font-bold rounded-full w-7 h-7 flex items-center justify-center text-sm shrink-0 mt-0.5">3</span>
                <p className="text-snl-text">Scroll to the bottom and tap <span className="font-semibold text-red-400">Delete Account</span>, then confirm.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">3. Request Deletion via Email</h2>
            <p className="mb-4">
              If you uninstalled Tea254 and want us to remove your username or specific content, email our team:
            </p>
            <div className="bg-snl-card border border-snl-border rounded-xl p-6 space-y-3">
              <p className="text-snl-text font-medium">Send an email to:</p>
              <p>
                <a
                  href="mailto:hello@shelnovalabs.com?subject=Tea254%20Account%20Deletion%20Request"
                  className="text-snl-accent hover:underline text-lg font-semibold"
                >
                  hello@shelnovalabs.com
                </a>
              </p>
              <p className="text-xs text-snl-muted">
                Subject: <span className="text-snl-text font-mono">Tea254 Account Deletion Request</span>
              </p>
              <p className="text-sm">
                Include your Tea254 @username, campus, and any details that help us verify your request. Because Tea254 uses
                anonymous authentication without email/phone collection, in-app deletion is the fastest and strongest way to
                verify ownership. Email requests are reviewed within 7 business days.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">4. What Data Is Deleted vs. Retained</h2>
            <p className="mb-3">When you delete your Tea254 account, our backend immediately removes:</p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Your Firebase Anonymous Authentication account and user ID;</li>
              <li>Your user profile and public profile record;</li>
              <li>Your reserved @username (releasing it for reuse);</li>
              <li>Any active Anonymous Match queue ticket;</li>
              <li>Your notification preferences, FCM device tokens, and personal block list;</li>
              <li>Cached feed and session data stored on your device.</li>
            </ul>
            <p className="mt-3">
              You can also delete individual posts and comments (including anonymous ones) before deleting your account.
              Resolved safety reports and immutable moderation audit logs may be retained for up to 12 months where necessary
              to prevent abuse or comply with legal obligations.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-snl-text mb-3">5. Contact</h2>
            <div className="mt-4 bg-snl-card border border-snl-border rounded-xl p-5 space-y-1">
              <p className="text-snl-text font-medium">ShelNova Labs Ltd.</p>
              <p>
                Email:{" "}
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
            <Link href="/tea254/terms" className="text-snl-muted hover:text-snl-text transition-colors">
              Terms of Service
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
