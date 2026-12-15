import type { Metadata } from "next";
import Link from "next/link";
import {
  AdMobDisclosure,
  AppLegalShell,
  B,
  ContactCard,
  Ext,
  GoogleLinks,
  InternationalTransfers,
  LegalBases,
  List,
  Mail,
  Section,
  YourRights,
} from "@/components/legal/AppLegal";

export const metadata: Metadata = {
  title: "Privacy Policy — Njia: KCSE Cluster Points | ShelNova Labs",
  description:
    "Privacy Policy for Njia: KCSE Cluster Points by ShelNova Labs Ltd. Grades stay on your phone; ads by Google AdMob.",
  alternates: { canonical: "/apps/njia/privacy" },
};

export default function NjiaPrivacyPolicy() {
  return (
    <AppLegalShell
      app="Njia: KCSE Cluster Points"
      title="Privacy Policy"
      updated="15 December 2026"
      otherHref="/apps/njia/terms"
      otherLabel="Terms of Use"
    >
      <Section n={1} title="Who we are">
        <p>
          ShelNova Labs Ltd., a company based in Nairobi, Kenya (&quot;we&quot;, &quot;us&quot;), publishes{" "}
          <B>Njia: KCSE Cluster Points</B>{" "}(&quot;Njia&quot;, &quot;the app&quot;), an Android app that estimates KCSE
          cluster points and shows courses and course guides. We are the data controller for the app under Kenya&apos;s
          Data Protection Act, 2019. This policy explains what data the app handles, why, who receives it and the
          choices you have. Njia is not linked to KUCCPS, KNEC or the Ministry of Education.
        </p>
      </Section>

      <Section n={2} title="Summary">
        <List>
          <li>No account and no sign-up. We never ask for your name, phone number, email, school or index number.</li>
          <li>The grades, interests and shortlist you enter are saved on your phone only and are never sent to us.</li>
          <li>The app downloads course data updates from our server; those requests contain none of your data.</li>
          <li>Ads are shown by Google AdMob, which collects device identifiers and approximate location for ads.</li>
          <li>We do not sell personal data.</li>
        </List>
      </Section>

      <Section n={3} title="Data that stays on your phone">
        <p className="mb-3">
          The subjects and grades you enter, the interests you pick and your shortlist are stored in the app&apos;s
          private storage on your phone so they are there next time. Your cluster points, the courses you qualify for
          and comparisons are all worked out on the phone. We cannot see this data, and it is not backed up to us.
        </p>
        <p>
          The <B>printable report</B>{" "}is also made on your phone. Where it goes (a printer, a saved PDF, an app you
          share it to) is your choice through Android&apos;s print and share screens.
        </p>
      </Section>

      <Section n={4} title="Data the app sends, and to whom">
        <p className="mb-3">
          <B>Course data updates (our server).</B>{" "}When you open the app it asks our server, run on Cloudflare, whether
          newer course data is available, and downloads it if so. The request contains no grades, interests or any
          identifier from the app. Like any website, Cloudflare receives your IP address and basic request details (time,
          file requested, device user agent) to deliver the file and protect the service. We do not use these to
          identify you, and we do not keep our own logs of them.
        </p>
        <AdMobDisclosure
          formats="a banner on some screens, an occasional full-screen ad after you close course guides, and an optional rewarded ad that unlocks the printable report."
          settingsPath="Ad privacy choices"
          rating="Teen (T)"
        />
      </Section>

      <Section n={5} title="Sharing you choose">
        <p className="mb-3">
          The <B>share card</B>{" "}(for example to WhatsApp Status) is an image made on your phone showing your top
          clusters, with your grades hidden. Sharing the shortlist sends its text. Nothing is shared unless you tap
          share and choose an app; what that app does with it is covered by its own policy.
        </p>
        <p>
          Links in the app (for example to the KUCCPS student portal) open other websites, which have their own privacy
          policies.
        </p>
      </Section>

      <Section n={6} title="Device permissions">
        <p>
          Njia asks for no special permissions. It uses internet access only for data updates and ads. It does not use
          your location, contacts, camera, microphone, photos or files.
        </p>
      </Section>

      <Section n={7} title="Why we use data (legal bases)">
        <LegalBases appData="saving your grades on your phone and downloading course data" />
      </Section>

      <Section n={8} title="Service providers">
        <p className="mb-3">
          Data leaves your phone only to these providers, each acting under its own terms and privacy policy:
        </p>
        <List>
          <li>
            <B>Google</B>{" "}(AdMob ads and the consent form), Google LLC and Google Ireland Limited.
          </li>
          <li>
            <B>Cloudflare, Inc.</B>{" "}(hosts the course data updates).{" "}
            <Ext href="https://www.cloudflare.com/privacypolicy/">Cloudflare privacy policy</Ext>.
          </li>
        </List>
        <div className="mt-3">
          <GoogleLinks />
        </div>
      </Section>

      <Section n={9} title="Students under 18">
        <p className="mb-3">
          Njia is meant for KCSE candidates and school leavers. In Play Console its target audience is 16 and over, and
          it is not directed at children under 13. Kenyan law treats anyone under 18 as a child, and many users are 17
          or 18.
        </p>
        <p className="mb-3">
          We designed the app so that no personal data about you reaches us: no account, and grades stay on the phone.
          The only personal data that leaves the phone is what Google&apos;s ad SDK collects (section 4), and we limit
          ads to content rated for teens. If you are under 18, please use Njia with the knowledge of a parent or
          guardian. A parent or guardian can turn off personalised ads or delete the phone&apos;s advertising ID in the
          device settings described above.
        </p>
        <p>
          If you are a parent or guardian and have a concern, email <Mail />{" "}and we will help.
        </p>
      </Section>

      <Section n={10} title="How long data is kept">
        <p>
          Data on your phone stays until you clear the app&apos;s data or uninstall the app. Data collected by Google
          for ads is kept according to Google&apos;s policies. Cloudflare keeps request data for short periods according
          to its own policy.
        </p>
      </Section>

      <Section n={11} title="Your rights">
        <YourRights />
      </Section>

      <Section n={12} title="Deleting your data">
        <p>
          Everything Njia saves is on your phone. To delete it, clear the app&apos;s storage (Settings → Apps → Njia →
          Storage → Clear storage) or uninstall the app. We hold no account or copy of your grades to delete.
        </p>
      </Section>

      <Section n={13} title="International transfers">
        <InternationalTransfers providers="Google and Cloudflare" />
      </Section>

      <Section n={14} title="Security">
        <p>
          Data the app sends goes over encrypted (HTTPS) connections. Data on your phone is kept in the app&apos;s private
          storage, which other apps cannot read. No system is perfectly secure, so protect your phone with a screen lock.
        </p>
      </Section>

      <Section n={15} title="Changes to this policy">
        <p>
          If we change what the app collects (for example by adding analytics or crash reporting), we will update this
          page and the date above before that version is released, and update the app&apos;s Data safety section on
          Google Play. See also the <Link href="/apps/njia/terms" className="text-snl-accent hover:underline">Terms of Use</Link>.
        </p>
      </Section>

      <ContactCard n={16} />
    </AppLegalShell>
  );
}
