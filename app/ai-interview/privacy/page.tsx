import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — AI Interview | ShelNova Labs",
  description:
    "Privacy Policy for AI Interview, the AI interview practice app by ShelNova Labs Ltd. What text is sent to the AI service, what is stored, crash reports, subscriptions and how to delete your data.",
};

export default function AiInterviewPrivacy() {
  const updated = "9 December 2026";

  return (
    <div data-snl-legal className="min-h-screen bg-snl-bg text-snl-text">
      <div className="border-b border-snl-border sticky top-0 z-30 bg-snl-bg/90 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-heading font-bold text-lg tracking-tight">
            Shel<span className="text-snl-accent">Nova</span> Labs
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link
              href="/ai-interview/terms"
              className="text-snl-muted hover:text-snl-text transition-colors hidden sm:inline"
            >
              Terms of Service
            </Link>
            <Link href="/privacy" className="text-snl-muted hover:text-snl-text transition-colors">
              ← All Policies
            </Link>
          </div>
        </div>
      </div>

      <div>
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-snl-accent text-xs font-mono font-medium tracking-widest uppercase">
              Legal Disclosures
            </span>
            <span className="text-snl-subtle text-xs">•</span>
            <span className="text-snl-subtle text-xs font-mono">AI Interview</span>
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-snl-text mb-4 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-snl-muted text-sm font-mono">
            Last updated: {updated}
          </p>
        </div>

        <div className="space-y-10 text-snl-muted leading-relaxed">
          <section>
            <h2 className="font-heading text-2xl font-bold text-snl-text mb-3">1. Introduction &amp; Scope</h2>
            <p>
              ShelNova Labs Ltd. (&quot;ShelNova Labs&quot;, &quot;we&quot;, &quot;us&quot;) provides <strong className="text-snl-text">AI Interview</strong> (&quot;the App&quot;), an app for practising job interviews with AI-written answer drafts. This policy explains what the App handles, who else is involved, how long data is kept, and your choices. You do not create an account, and we do not sell your data or show advertising.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-snl-text mb-3">2. What stays on your phone</h2>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Your profiles, CV and other documents, job descriptions, transcripts, answers, feedback, practice history and settings are stored in a database on your phone only.</li>
              <li><strong className="text-snl-text">Your voice</strong>: microphone audio is turned into text on your phone and is never uploaded or saved.</li>
              <li>Uninstalling the App, or choosing <strong className="text-snl-text">Delete all data</strong> in Settings, removes all of this.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-snl-text mb-3">3. What is sent to the AI, and only with your agreement</h2>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>When you practise, the App sends text to our service so it can write answers and feedback: your name and target role, your CV and notes (or the excerpts most relevant to the job), the job description, each question, and your transcribed answer when you ask for feedback.</li>
              <li><strong className="text-snl-text">Your explicit agreement</strong>: the App asks for your explicit agreement before sending anything, and sends nothing until you agree. You can withdraw it at any time in <strong className="text-snl-text">Settings → Send my text to the AI</strong> (practice then stops working).</li>
              <li>Our service forwards that text to hosted AI model providers: <strong className="text-snl-text">Google (Gemini)</strong>, and <strong className="text-snl-text">Groq</strong> as a backup. Our service does not store or log your text. The providers process it to produce the reply, may keep it for a limited time to detect abuse, and, under the paid terms we use, do not use it to train their models. Your text is sent over an encrypted (HTTPS) connection.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-snl-text mb-3">4. What our service keeps</h2>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>A random <strong className="text-snl-text">install ID</strong> the App creates (no name, email or account), used to apply the free daily allowance and to tell one install from another.</li>
              <li>How many seconds of free practice that install used today, and request counts and timings (no text).</li>
              <li>Your IP address, used briefly to limit how many installs can be created from one address to stop abuse. We do not link it to your content.</li>
              <li>If you subscribe or use an access code: your Google Play purchase token or App Store transaction ID, the product, and when access ends. We never see your card details.</li>
            </ul>
            <p className="mt-3">
              Our service runs on <strong className="text-snl-text">Cloudflare</strong>, which processes requests on our behalf. We do not collect your name, email address, contacts or location.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-snl-text mb-3">5. Crash reports and statistics</h2>
            <p>
              Release builds send anonymous crash reports and a few usage counts (for example which practice mode was started) to Google Firebase (Crashlytics and Analytics). They contain technical details such as device model, operating system and app version, and a Firebase installation ID. They never contain your CV, questions, answers or voice. The advertising ID is not collected, and we do not track you across other companies&apos; apps or websites. You can turn these off in <strong className="text-snl-text">Settings</strong> at any time.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-snl-text mb-3">6. Payments</h2>
            <p>
              Payments are processed by Google Play (Android) or the App Store (iPhone) under their terms. We never see your card details. We receive only the purchase confirmation needed to unlock Premium.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-snl-text mb-3">7. Who else handles data</h2>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li><strong className="text-snl-text">Google (Gemini)</strong> and <strong className="text-snl-text">Groq</strong> (backup): hosted AI model providers that receive the text described in section 3 to generate replies.</li>
              <li><strong className="text-snl-text">Cloudflare</strong>: hosting of our service.</li>
              <li><strong className="text-snl-text">Google Firebase</strong>: anonymous crash reports and usage statistics.</li>
              <li><strong className="text-snl-text">Google Play</strong> or <strong className="text-snl-text">Apple</strong>: purchases and subscriptions.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-snl-text mb-3">8. Your choices and rights</h2>
            <p>
              You can withdraw AI consent in Settings (<strong className="text-snl-text">Send my text to the AI</strong>), delete everything on your phone (<strong className="text-snl-text">Settings → Delete all data</strong>) or uninstall the App, turn off crash reports and statistics, or cancel a subscription in Google Play or the App Store. Because our service knows an install only by a random ID, to have the small server-side records for your install removed, copy your install ID from <strong className="text-snl-text">Settings → Privacy</strong> and follow <Link href="/ai-interview/delete-account" className="text-snl-accent hover:underline">Delete your data</Link>. Depending on where you live you may have further rights, such as access and correction; contact us and we will respond within 30 days.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-snl-text mb-3">9. Children</h2>
            <p>
              AI Interview is not directed to children under 13 (or under 16 where required by local law), and we do not knowingly collect their data.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-snl-text mb-3">10. Changes</h2>
            <p>
              If we change this policy we will update the date above and, for changes that affect what is sent or how it is used, ask again in the App.
            </p>
          </section>

          <section className="bg-snl-card border border-snl-border rounded-xl p-6">
            <h2 className="font-heading text-xl font-bold text-snl-text mb-2">Contact</h2>
            <p className="text-sm">Questions about privacy: <a href="mailto:legal@shelnovalabs.com" className="text-snl-accent hover:underline">legal@shelnovalabs.com</a> or <a href="mailto:hello@shelnovalabs.com" className="text-snl-accent hover:underline">hello@shelnovalabs.com</a>.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
