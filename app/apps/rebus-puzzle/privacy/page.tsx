import type { Metadata } from "next";
import Link from "next/link";
import {
  AdMobDisclosure,
  AppLegalShell,
  B,
  ContactCard,
  GoogleLinks,
  InternationalTransfers,
  LegalBases,
  List,
  Mail,
  Section,
  YourRights,
} from "@/components/legal/AppLegal";

export const metadata: Metadata = {
  title: "Privacy Policy — Rebus Puzzle | ShelNova Labs",
  description:
    "Privacy Policy for Rebus Puzzle by ShelNova Labs Ltd. Progress stays on your device; ads by Google AdMob.",
  alternates: { canonical: "/apps/rebus-puzzle/privacy" },
};

export default function RebusPrivacyPolicy() {
  return (
    <AppLegalShell
      app="Rebus Puzzle"
      title="Privacy Policy"
      updated="15 December 2026"
      otherHref="/apps/rebus-puzzle/terms"
      otherLabel="Terms of Use"
    >
      <Section n={1} title="Who we are">
        <p>
          ShelNova Labs Ltd., a company based in Nairobi, Kenya (&quot;we&quot;, &quot;us&quot;), publishes{" "}
          <B>Rebus Puzzle</B>{" "}(&quot;the game&quot;), a picture word-puzzle game for Android. We are the data controller
          for the game under Kenya&apos;s Data Protection Act, 2019. This policy explains what data the game handles,
          why, who receives it and the choices you have.
        </p>
      </Section>

      <Section n={2} title="Summary">
        <List>
          <li>No account and no sign-up. We never ask for your name, email or phone number.</li>
          <li>Your progress, coins, hints, streak and settings are saved on your device only.</li>
          <li>Ads are shown by Google AdMob, which collects device identifiers and approximate location for ads.</li>
          <li>We do not sell personal data.</li>
        </List>
      </Section>

      <Section n={3} title="Data that stays on your device">
        <p>
          Your solved levels and stars, coins, hints used, daily puzzle results and streak, and settings are stored in
          the game&apos;s private storage on your device. We do not receive them, and they are not backed up to us, so
          they are lost if you clear the game&apos;s data or uninstall it.
        </p>
      </Section>

      <Section n={4} title="Advertising">
        <AdMobDisclosure
          formats="occasional full-screen ads between levels and after the daily puzzle, and optional rewarded ads that give coins."
          settingsPath="Settings → Ad privacy choices"
          rating="Teen (T)"
        />
      </Section>

      <Section n={5} title="Sharing you choose">
        <p>
          Share images (for example asking a friend for help, or your daily result) are made on your device and never
          show the answer. They include a Google Play link to the game; the link carries a tag saying which share button
          was used (for example &quot;daily_result&quot;), so we can see in Google Play Console how many installs come
          from shares. It contains nothing about you. Nothing is shared unless you tap share and choose an app; what
          that app does with it is covered by its own policy.
        </p>
      </Section>

      <Section n={6} title="Device permissions">
        <p>
          The game asks for no special permissions. Internet access is used only for ads. It does not use your location,
          contacts, camera, microphone, photos or files.
        </p>
      </Section>

      <Section n={7} title="Why we use data (legal bases)">
        <LegalBases appData="saving your progress on your device" />
      </Section>

      <Section n={8} title="Service providers">
        <p className="mb-3">
          Data leaves your device only to Google (AdMob ads and the consent form), Google LLC and Google Ireland
          Limited, under Google&apos;s own terms:
        </p>
        <GoogleLinks />
      </Section>

      <Section n={9} title="Children">
        <p className="mb-3">
          Rebus Puzzle is made for players aged 13 and over and is not directed at children under 13. We do not
          knowingly collect personal data from children under 13. Kenyan law treats anyone under 18 as a child: if you
          are under 18, please play with the knowledge of a parent or guardian.
        </p>
        <p>
          The game itself collects no personal data, and we limit ads to content rated for teens. A parent or guardian
          can turn off personalised ads or delete the device&apos;s advertising ID in the device settings described
          above. If you believe a child under 13 is using the game, or you have any concern as a parent, email{" "}
          <Mail />{" "}and we will help.
        </p>
      </Section>

      <Section n={10} title="How long data is kept">
        <p>
          Data on your device stays until you clear the game&apos;s data or uninstall it. Data collected by Google for
          ads is kept according to Google&apos;s policies.
        </p>
      </Section>

      <Section n={11} title="Your rights">
        <YourRights />
      </Section>

      <Section n={12} title="Deleting your data">
        <p>
          Clear the game&apos;s storage (Settings → Apps → Rebus Puzzle → Storage → Clear storage) or uninstall it. We
          hold no account or copy of your progress to delete.
        </p>
      </Section>

      <Section n={13} title="International transfers">
        <InternationalTransfers providers="Google" />
      </Section>

      <Section n={14} title="Security">
        <p>
          Ad requests go over encrypted (HTTPS) connections, and your progress is kept in the game&apos;s private
          storage, which other apps cannot read. No system is perfectly secure.
        </p>
      </Section>

      <Section n={15} title="Changes to this policy">
        <p>
          If we change what the game collects (for example by adding analytics, crash reporting, remote settings or
          notifications), we will update this page and the date above before that version is released, and update the
          game&apos;s Data safety section on Google Play. See also the{" "}
          <Link href="/apps/rebus-puzzle/terms" className="text-snl-accent hover:underline">
            Terms of Use
          </Link>
          .
        </p>
      </Section>

      <ContactCard n={16} />
    </AppLegalShell>
  );
}
