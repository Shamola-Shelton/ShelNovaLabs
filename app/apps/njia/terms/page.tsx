import type { Metadata } from "next";
import Link from "next/link";
import {
  AppLegalShell,
  B,
  ContactCard,
  Ext,
  List,
  Section,
  TermsAds,
  TermsGooglePlay,
  TermsLaw,
  TermsWarranty,
} from "@/components/legal/AppLegal";

export const metadata: Metadata = {
  title: "Terms of Use — Njia: KCSE Cluster Points | ShelNova Labs",
  description: "Terms of Use for Njia: KCSE Cluster Points by ShelNova Labs Ltd.",
  alternates: { canonical: "/apps/njia/terms" },
};

const link = "text-snl-accent hover:underline";

export default function NjiaTerms() {
  return (
    <AppLegalShell
      app="Njia: KCSE Cluster Points"
      title="Terms of Use"
      updated="15 December 2026"
      otherHref="/apps/njia/privacy"
      otherLabel="Privacy Policy"
    >
      <Section n={1} title="Agreement">
        <p>
          These terms are an agreement between you and ShelNova Labs Ltd. (&quot;we&quot;, &quot;us&quot;) for the use
          of <B>Njia: KCSE Cluster Points</B>{" "}(&quot;Njia&quot;, &quot;the app&quot;). By installing or using the app
          you accept them. If you do not accept them, do not use the app. If you are under 18, please read them with a
          parent or guardian.
        </p>
      </Section>

      <Section n={2} title="What Njia is, and is not">
        <p className="mb-3">
          Njia estimates KCSE cluster points from the grades you enter, using the widely published weighted cluster
          formula, and shows courses you may qualify for, course guides, comparisons and a shortlist.
        </p>
        <p className="mb-3">
          <B>Njia is not linked to, endorsed by or acting for KUCCPS, KNEC or the Ministry of Education.</B>{" "}KUCCPS
          does not publish its exact method, so your official points may differ from Njia&apos;s estimate. Cut-off
          points, course lists, pay figures and job-market notes come from public sources, change from year to year and
          may be out of date or wrong.
        </p>
        <p>
          Njia is a planning aid, not official advice. Always confirm your cluster points, course requirements and
          choices on the{" "}
          <Ext href="https://students.kuccps.net">KUCCPS student portal</Ext>{" "}and with the institution before you
          apply. You are responsible for your own application and choices.
        </p>
      </Section>

      <Section n={3} title="Your use of the app">
        <p className="mb-3">We give you a personal, non-exclusive, non-transferable licence to use Njia on your own devices. You agree not to:</p>
        <List>
          <li>copy, resell or republish the app&apos;s course data or guides, or use them to build a competing service</li>
          <li>decompile or modify the app, except as the law allows</li>
          <li>interfere with our data server or overload it</li>
          <li>present Njia&apos;s estimates as official KUCCPS or KNEC results</li>
        </List>
      </Section>

      <Section n={4} title="Advertising and the printable report">
        <TermsAds />
        <p className="mt-3">
          The printable report is unlocked by watching an optional rewarded ad. If no ad is available, the report is
          given anyway. Every course list stays free.
        </p>
      </Section>

      <Section n={5} title="Privacy">
        <p>
          Your grades stay on your phone. How the app and its ad provider handle data is explained in the{" "}
          <Link href="/apps/njia/privacy" className={link}>
            Privacy Policy
          </Link>
          .
        </p>
      </Section>

      <Section n={6} title="Intellectual property">
        <p>
          The app, its design, the course guides we wrote and the &quot;Njia&quot; name belong to ShelNova Labs Ltd.
          Names of institutions and bodies belong to their owners and are used only to identify them.
        </p>
      </Section>

      <Section n={7} title="No warranty and limits on liability">
        <TermsWarranty app="Njia" />
        <p className="mt-3">
          In particular, we are not responsible for decisions made on the basis of an estimate in the app, including a
          course not being offered, a cut-off being different or an application being unsuccessful.
        </p>
      </Section>

      <Section n={8} title="Changes and ending">
        <p>
          We may update, change or stop the app or its data, and may update these terms. Changes are posted on this page
          with a new date; using the app after that means you accept them. You can stop using Njia at any time by
          uninstalling it.
        </p>
      </Section>

      <Section n={9} title="Google Play">
        <TermsGooglePlay />
      </Section>

      <Section n={10} title="Governing law">
        <TermsLaw />
      </Section>

      <ContactCard n={11} />
    </AppLegalShell>
  );
}
