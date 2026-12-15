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
  title: "Privacy Policy — Borderline: Guess the Country | ShelNova Labs",
  description:
    "Privacy Policy for Borderline: Guess the Country by ShelNova Labs Ltd. Progress and reminders stay on your device; ads by Google AdMob.",
  alternates: { canonical: "/apps/borderline/privacy" },
};

export default function BorderlinePrivacyPolicy() {
  return (
    <AppLegalShell
      app="Borderline: Guess the Country"
      title="Privacy Policy"
      updated="15 December 2026"
      otherHref="/apps/borderline/terms"
      otherLabel="Terms of Use"
    >
      <Section n={1} title="Who we are">
        <p>
          ShelNova Labs Ltd., a company based in Nairobi, Kenya (&quot;we&quot;, &quot;us&quot;), publishes{" "}
          <B>Borderline: Guess the Country</B>{" "}(&quot;Borderline&quot;, &quot;the game&quot;), a geography guessing
          game for Android. We are the data controller for the game under Kenya&apos;s Data Protection Act, 2019. This
          policy explains what data the game handles, why, who receives it and the choices you have.
        </p>
      </Section>

      <Section n={2} title="Summary">
        <List>
          <li>No account and no sign-up. We never ask for your name, email or phone number.</li>
          <li>Your progress, daily results, streak and settings are saved on your device only.</li>
          <li>Reminders are scheduled on your device; no notification server is involved.</li>
          <li>Ads are shown by Google AdMob, which collects device identifiers and approximate location for ads.</li>
          <li>We do not sell personal data.</li>
        </List>
      </Section>

      <Section n={3} title="Data that stays on your device">
        <p>
          Your level progress, coins, daily puzzle results and streak, and settings (reminder time, kilometres or miles, sound)
          are stored in the game&apos;s private storage on your device. We do not receive them, and they are not backed
          up to us, so they are lost if you clear the game&apos;s data or uninstall it.
        </p>
      </Section>

      <Section n={4} title="Reminder notifications (optional)">
        <p>
          If you turn reminders on and allow notifications, the game schedules daily puzzle reminders on your device at
          the time you choose. To do this it reads your device&apos;s time zone setting; the time zone is used only on
          the device and never sent anywhere. The game also asks Android to keep reminders after the device restarts.
          You can change or turn off reminders in the game&apos;s Settings, or block notifications in your device
          settings, at any time.
        </p>
      </Section>

      <Section n={5} title="Advertising">
        <AdMobDisclosure
          formats="occasional full-screen ads after levels and after the daily puzzle, and optional rewarded ads that give coins."
          settingsPath="Settings → Ad privacy choices"
          rating="Teen (T)"
        />
      </Section>

      <Section n={6} title="Sharing you choose">
        <p>
          Share images and the emoji result grid are made on your device. Nothing is shared unless you tap share and
          choose an app; what that app does with it is covered by its own policy.
        </p>
      </Section>

      <Section n={7} title="Device permissions">
        <List>
          <li>
            <B>Notifications</B>: only if you turn on reminders.
          </li>
          <li>
            <B>Run at startup</B>: so scheduled reminders survive a restart.
          </li>
          <li>
            <B>Internet</B>: for ads only.
          </li>
        </List>
        <p className="mt-3">
          The game does not use your location (the maps are of countries, not of you), contacts, camera, microphone,
          photos or files.
        </p>
      </Section>

      <Section n={8} title="Why we use data (legal bases)">
        <LegalBases appData="saving your progress and scheduling the reminders you ask for" />
      </Section>

      <Section n={9} title="Service providers">
        <p className="mb-3">
          Data leaves your device only to Google (AdMob ads and the consent form), Google LLC and Google Ireland
          Limited, under Google&apos;s own terms:
        </p>
        <GoogleLinks />
      </Section>

      <Section n={10} title="Children">
        <p className="mb-3">
          Borderline is made for players aged 13 and over and is not directed at children under 13. We do not knowingly
          collect personal data from children under 13. Kenyan law treats anyone under 18 as a child: if you are under
          18, please play with the knowledge of a parent or guardian.
        </p>
        <p>
          The game itself collects no personal data, and we limit ads to content rated for teens. A parent or guardian
          can turn off personalised ads or delete the device&apos;s advertising ID in the device settings described
          above. If you believe a child under 13 is using the game, or you have any concern as a parent, email{" "}
          <Mail />{" "}and we will help.
        </p>
      </Section>

      <Section n={11} title="How long data is kept">
        <p>
          Data on your device stays until you clear the game&apos;s data or uninstall it. Data collected by Google for
          ads is kept according to Google&apos;s policies.
        </p>
      </Section>

      <Section n={12} title="Your rights">
        <YourRights />
      </Section>

      <Section n={13} title="Deleting your data">
        <p>
          Clear the game&apos;s storage (Settings → Apps → Borderline → Storage → Clear storage) or uninstall it. We
          hold no account or copy of your progress to delete.
        </p>
      </Section>

      <Section n={14} title="International transfers">
        <InternationalTransfers providers="Google" />
      </Section>

      <Section n={15} title="Security">
        <p>
          Ad requests go over encrypted (HTTPS) connections, and your progress is kept in the game&apos;s private
          storage, which other apps cannot read. No system is perfectly secure.
        </p>
      </Section>

      <Section n={16} title="Changes to this policy">
        <p>
          If we change what the game collects (for example by adding analytics or crash reporting), we will update this
          page and the date above before that version is released, and update the game&apos;s Data safety section on
          Google Play. See also the{" "}
          <Link href="/apps/borderline/terms" className="text-snl-accent hover:underline">
            Terms of Use
          </Link>
          .
        </p>
      </Section>

      <ContactCard n={17} />
    </AppLegalShell>
  );
}
