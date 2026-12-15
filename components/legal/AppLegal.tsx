import Link from "next/link";
import type { ReactNode } from "react";

// Shared frame and common sections for the /apps/<app>/privacy and
// /apps/<app>/terms pages. Same look as the other app policies (e.g. /etymon).
// These URLs are entered in Google Play Console: keep the paths stable.

export const CONTACT_EMAIL = "hello@shelnovalabs.com";

const a = "text-snl-accent hover:underline";

type ShellProps = {
  app: string;
  title: string;
  updated: string;
  otherHref: string;
  otherLabel: string;
  children: ReactNode;
};

export function AppLegalShell({ app, title, updated, otherHref, otherLabel, children }: ShellProps) {
  return (
    <div data-snl-legal className="min-h-screen bg-snl-bg text-snl-text">
      <div className="border-b border-snl-border sticky top-0 z-30 bg-snl-bg/90 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-heading font-bold text-lg tracking-tight">
            Shel<span className="text-snl-accent">Nova</span> Labs
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link href={otherHref} className="text-snl-muted hover:text-snl-text transition-colors hidden sm:inline">
              {otherLabel}
            </Link>
            <Link href="/privacy" className="text-snl-muted hover:text-snl-text transition-colors">
              ← All Policies
            </Link>
          </div>
        </div>
      </div>

      <div>
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-snl-accent text-xs font-mono font-medium tracking-widest uppercase">
              Legal Disclosures
            </span>
            <span className="text-snl-subtle text-xs">•</span>
            <span className="text-snl-subtle text-xs font-mono">{app}</span>
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-snl-text mb-4 tracking-tight">{title}</h1>
          <p className="text-snl-muted text-sm font-mono">Last updated: {updated}</p>
        </div>
        <div className="space-y-10 text-snl-muted leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

export function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-heading text-2xl font-bold text-snl-text mb-3">
        {n}. {title}
      </h2>
      {children}
    </section>
  );
}

export function B({ children }: { children: ReactNode }) {
  return <span className="text-snl-text font-medium">{children}</span>;
}

export function List({ children }: { children: ReactNode }) {
  return <ul className="list-disc list-inside space-y-2 ml-2">{children}</ul>;
}

export function Mail() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className={a}>
      {CONTACT_EMAIL}
    </a>
  );
}

export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className={a} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function ContactCard({ n }: { n: number }) {
  return (
    <section className="bg-snl-card border border-snl-border rounded-xl p-6">
      <h2 className="font-heading text-xl font-bold text-snl-text mb-2">{n}. Contact</h2>
      <div className="space-y-1 text-sm font-mono text-snl-text">
        <p>ShelNova Labs Ltd.</p>
        <p>
          Email: <Mail />
        </p>
        <p>Phone: +254 707 605 641</p>
        <p>
          Website:{" "}
          <a href="https://shelnovalabs.com" className={a}>
            https://shelnovalabs.com
          </a>
        </p>
        <p className="text-snl-muted text-xs pt-1">Nairobi, Kenya</p>
      </div>
    </section>
  );
}

/**
 * How AdMob and Google's consent form work. True for all three apps:
 * the consent form only appears where a regulation Google supports applies,
 * so the text must not promise a prompt to everyone.
 */
export function AdMobDisclosure({
  formats,
  settingsPath,
  rating,
}: {
  formats: ReactNode;
  settingsPath: string;
  rating: string;
}) {
  return (
    <>
      <p className="mb-3">
        <B>Advertising (Google AdMob).</B>{" "}The app is free and shows ads through Google AdMob: {formats} When an ad is
        requested, the Google Mobile Ads SDK built into the app collects and sends to Google: your device&apos;s
        advertising ID, your IP address (from which an approximate location is worked out), device and app information
        (such as model, operating system, language and app version), and how you interact with ads. Google and its ad
        partners use this to show ads, limit how often you see the same ad, measure ads, prevent fraud and, where
        allowed, personalise ads. We do not receive your advertising ID or any of this data in a form that identifies
        you; we see only totals such as how many ads were shown.
      </p>
      <p className="mb-3">
        <B>Consent.</B>{" "}In the European Economic Area, the United Kingdom, Switzerland and other places where the law
        requires it, the app shows Google&apos;s consent form before ads use your data, and you can change your choice
        later in the app under <B>{settingsPath}</B>. Google decides where the form appears; in other countries,
        including Kenya, it does not appear, and ads may be personalised unless you opt out on your device: on Android,
        go to <B>Settings → Google → Ads</B>{" "}(or <B>Settings → Privacy → Ads</B>) to delete or reset your advertising ID
        or opt out of personalised ads.
      </p>
      <p>
        <B>Ad content.</B>{" "}We set the maximum ad content rating in the app to <B>{rating}</B>, so ads rated for adults
        only are not requested. Rewarded ads are always optional: you choose to watch one, and nothing else in the app
        depends on it.
      </p>
    </>
  );
}

export function GoogleLinks() {
  return (
    <List>
      <li>
        <Ext href="https://policies.google.com/technologies/partner-sites">
          How Google uses information from apps that use its services
        </Ext>
      </li>
      <li>
        <Ext href="https://policies.google.com/privacy">Google Privacy Policy</Ext>
      </li>
      <li>
        <Ext href="https://support.google.com/admob/answer/6128543">AdMob and your data</Ext>
      </li>
    </List>
  );
}

/** Rights under Kenya's Data Protection Act 2019 and other laws. */
export function YourRights({ extra, handled }: { extra?: ReactNode; handled?: ReactNode }) {
  return (
    <>
      <p className="mb-3">
        Under Kenya&apos;s Data Protection Act, 2019 you have the right to be told how your personal data is used, to
        access it, to object to its use, to have false or misleading data corrected, to have it deleted, and to
        withdraw consent you have given. People in other places (for example under the EU or UK GDPR) have similar
        rights. To use any of them, email <Mail />. We will answer within the time the law allows, and we may ask for
        information to confirm the request is genuine.
      </p>
      <p className="mb-3">
        {handled ?? (
          <>
            Because the app has no accounts and we do not hold your in-app data on our servers, most requests are
            handled on your device: you can clear the app&apos;s data or uninstall it.
          </>
        )}{" "}
        For data held by Google for advertising, use
        your device&apos;s ad settings or{" "}
        <Ext href="https://myadcenter.google.com/">Google&apos;s My Ad Center</Ext>.
        {extra}
      </p>
      <p>
        If you are not satisfied with our answer, you can complain to the{" "}
        <Ext href="https://www.odpc.go.ke/">Office of the Data Protection Commissioner</Ext>{" "}in Kenya, or to the data
        protection authority where you live.
      </p>
    </>
  );
}

/** Lawful bases, the same for each app. */
export function LegalBases({ appData }: { appData: string }) {
  return (
    <List>
      <li>
        <B>Providing the app</B>{" "}({appData}): to perform our agreement with you, the Terms of Use.
      </li>
      <li>
        <B>Ads in regions that require consent:</B>{" "}your consent, given in Google&apos;s consent form, which you can
        withdraw at any time.
      </li>
      <li>
        <B>Ads elsewhere, security and fraud prevention:</B>{" "}our legitimate interest in keeping the app free and
        working safely. You can object, and you can opt out of personalised ads in your device settings.
      </li>
    </List>
  );
}

export function InternationalTransfers({ providers }: { providers: string }) {
  return (
    <p>
      {providers} may process data on servers outside Kenya, including in the United States and the European Union. We
      rely on these providers&apos; data protection terms and safeguards, as section 48 of the Data Protection Act
      allows.
    </p>
  );
}

/** Terms sections shared by the three apps. */
export function TermsAds() {
  return (
    <p>
      The app is free and supported by ads served through Google AdMob. Rewarded ads are optional. Ads come from third
      parties: we do not control their content and are not responsible for the products, sites or services they
      promote. Do not tamper with the app to hide, block or fake ads or ad rewards.
    </p>
  );
}

export function TermsWarranty({ app }: { app: string }) {
  return (
    <>
      <p className="mb-3">
        {app} is provided &quot;as is&quot; and &quot;as available&quot;, without warranties of any kind, express or
        implied, including fitness for a particular purpose and non-infringement. We do not promise it will be free of
        errors or always available.
      </p>
      <p>
        To the extent the law allows, ShelNova Labs Ltd. and its directors and staff are not liable for any indirect,
        incidental or consequential loss, or for lost data or progress, arising from your use of the app. Nothing in these terms limits rights you have under Kenya&apos;s
        Consumer Protection Act, 2012 or other laws that cannot be excluded.
      </p>
    </>
  );
}

export function TermsLaw() {
  return (
    <p>
      These terms are governed by the laws of Kenya. We will first try to settle any dispute informally: email us.
      Otherwise disputes go to the competent courts of Nairobi, Kenya, unless the law of your country gives you the
      right to bring a claim where you live.
    </p>
  );
}

export function TermsGooglePlay() {
  return (
    <p>
      If you downloaded the app from Google Play, Google Play&apos;s terms also apply to the download. These terms are
      between you and ShelNova Labs Ltd., not Google, and we, not Google, are responsible for the app.
    </p>
  );
}
