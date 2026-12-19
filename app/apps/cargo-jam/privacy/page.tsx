import type { Metadata } from "next";
import Link from "next/link";
import {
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
  title: "Privacy Policy — Cargo Jam: Color Sort Puzzle | ShelNova Labs",
  description:
    "Privacy Policy for Cargo Jam: Color Sort Puzzle by ShelNova Labs Ltd. Progress stays on your device; Firebase analytics and crash reports; ads by Google AdMob.",
  alternates: { canonical: "/apps/cargo-jam/privacy" },
};

const events: [string, string][] = [
  ["level_start, level_complete, level_fail, level_restart", "Level number, difficulty and attempt number."],
  ["booster_used, coins_earned, coins_spent", "Which booster or reward, how many coins, and the level."],
  ["ad_offer, ad_result, ad_impression", "Where an ad was offered, whether it was shown, finished or skipped, and the ad revenue Google reports for it."],
  ["max_level (user property)", "The highest level reached."],
];

export default function CargoJamPrivacyPolicy() {
  return (
    <AppLegalShell
      app="Cargo Jam: Color Sort Puzzle"
      title="Privacy Policy"
      updated="19 December 2026"
      otherHref="/apps/cargo-jam/terms"
      otherLabel="Terms of Use"
    >
      <Section n={1} title="Who we are">
        <p>
          ShelNova Labs Ltd., a company based in Nairobi, Kenya (&quot;we&quot;, &quot;us&quot;), publishes{" "}
          <B>Cargo Jam: Color Sort Puzzle</B>{" "}(&quot;the game&quot;, package <B>com.shelnova.cargojam</B>), a 3D
          container-sorting puzzle game for Android. We are the data controller for the game under Kenya&apos;s Data
          Protection Act, 2019. This policy explains what data the game handles, why, who receives it and the choices
          you have.
        </p>
      </Section>

      <Section n={2} title="Summary">
        <List>
          <li>No account and no sign-up. We never ask for your name, email or phone number.</li>
          <li>Your progress, coins, boosters and settings are saved on your device only.</li>
          <li>
            Google Firebase collects gameplay statistics and crash reports under a random installation number, so we can
            balance levels and fix bugs.
          </li>
          <li>Ads are shown by Google AdMob, which collects device identifiers and approximate location for ads.</li>
          <li>We do not sell personal data.</li>
        </List>
      </Section>

      <Section n={3} title="Data that stays on your device">
        <p>
          Your completed levels and current level, coins, Undo, Shuffle and Extra Slot boosters, daily counters (free
          chests opened and rewarded ads watched that day) and sound, music and vibration settings are stored in the
          game&apos;s private storage on your device. We do not receive them, and they are not backed up to us, so they
          are lost if you clear the game&apos;s data or uninstall it.
        </p>
      </Section>

      <Section n={4} title="Gameplay statistics and crash reports (Google Firebase)">
        <p className="mb-3">
          The game uses Google Firebase Analytics and Firebase Crashlytics. They collect the following under a random
          number that Firebase makes for this installation, together with basic device and app information (device
          model, Android version, language, country, app version, and when and how long the game is played):
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border border-snl-border">
            <thead>
              <tr className="text-left text-snl-text">
                <th className="p-2 border-b border-snl-border">Event</th>
                <th className="p-2 border-b border-snl-border">Contents</th>
              </tr>
            </thead>
            <tbody>
              {events.map(([name, contents]) => (
                <tr key={name}>
                  <td className="p-2 border-b border-snl-border font-mono text-xs text-snl-text">{name}</td>
                  <td className="p-2 border-b border-snl-border">{contents}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-3">
          If the game crashes, Crashlytics sends a crash report: the technical error trace, device model, Android version,
          free memory and app version. We use this data only to find levels that are too hard or too easy, decide how
          often ads appear, and fix crashes. It does not include your name or contact details, and we do not use it to
          identify you.
        </p>
        <p>
          <B>Remote settings.</B>{" "}The game also downloads a few settings from Firebase Remote Config, such as how often
          full-screen ads may appear. This request carries the same random installation number and nothing about you.
        </p>
      </Section>

      <Section n={5} title="Advertising">
        <p className="mb-3">
          <B>Advertising (Google AdMob).</B>{" "}The game is free and shows ads through Google AdMob: full-screen ads after
          some completed levels (not in the first levels), and optional rewarded ads that give coins or a booster. When an
          ad is requested, the Google Mobile Ads SDK built into the game collects and sends to Google: your device&apos;s
          advertising ID, your IP address (from which an approximate location is worked out), device and app information
          (such as model, operating system, language and app version), and how you interact with ads. Google and its ad
          partners use this to show ads, limit how often you see the same ad, measure ads, prevent fraud and, where
          allowed, personalise ads. We do not receive your advertising ID; we see totals such as how many ads were shown
          and what they earned.
        </p>
        <p className="mb-3">
          <B>Consent.</B>{" "}In the European Economic Area, the United Kingdom, Switzerland and other places where the law
          requires it, the game shows Google&apos;s consent form before ads use your data, and you can change your choice
          later in the game under <B>Settings → Privacy options</B>. Google decides where the form appears; in other
          countries, including Kenya, it does not appear, and ads may be personalised unless you opt out on your device:
          on Android, go to <B>Settings → Google → Ads</B>{" "}(or <B>Settings → Privacy → Ads</B>) to delete or reset your
          advertising ID or opt out of personalised ads.
        </p>
        <p>
          <B>Rewarded ads are optional.</B>{" "}You choose to watch one, and you can always play on without it.
        </p>
      </Section>

      <Section n={6} title="Device permissions">
        <p>
          The game uses internet access (for ads, remote settings, statistics and crash reports; the puzzles play
          offline), network state (to check for a connection before loading an ad), the advertising ID permission (for
          AdMob) and vibration (for light haptic feedback, which you can turn off in Settings). It does not use your
          location, contacts, camera, microphone, photos or files.
        </p>
      </Section>

      <Section n={7} title="Why we use data (legal bases)">
        <LegalBases appData="saving your progress on your device" />
        <p className="mt-3">
          Gameplay statistics and crash reports are based on our legitimate interest in keeping the game fair, balanced
          and working. You can object by emailing <Mail />.
        </p>
      </Section>

      <Section n={8} title="Service providers">
        <p className="mb-3">
          Data leaves your device only to Google: Firebase (Analytics, Crashlytics, Remote Config), AdMob ads and the
          consent form, provided by Google LLC and Google Ireland Limited under Google&apos;s own terms:
        </p>
        <GoogleLinks />
        <div className="mt-3">
          <List>
            <li>
              <Ext href="https://firebase.google.com/support/privacy">Privacy and security in Firebase</Ext>
            </li>
          </List>
        </div>
      </Section>

      <Section n={9} title="Children">
        <p className="mb-3">
          Cargo Jam is a general-audience game for players aged 13 and over and is not directed at children under 13. We
          do not knowingly collect personal data from children under 13. Kenyan law treats anyone under 18 as a child: if
          you are under 18, please play with the knowledge of a parent or guardian.
        </p>
        <p>
          A parent or guardian can turn off personalised ads or delete the device&apos;s advertising ID in the device
          settings described above. If you believe a child under 13 is using the game, or you have any concern as a
          parent, email <Mail />{" "}and we will help.
        </p>
      </Section>

      <Section n={10} title="How long data is kept">
        <List>
          <li>Data on your device stays until you clear the game&apos;s data or uninstall it.</li>
          <li>
            Crashlytics reports are deleted after 90 days. Analytics events are kept for the retention period set in our
            Firebase project, at most 14 months.
          </li>
          <li>Data collected by Google for ads is kept according to Google&apos;s policies.</li>
        </List>
      </Section>

      <Section n={11} title="Your rights">
        <YourRights />
      </Section>

      <Section n={12} title="Deleting your data">
        <p>
          Clear the game&apos;s storage (Settings → Apps → Cargo Jam → Storage → Clear storage) or uninstall it. We hold
          no account or copy of your progress. To ask us to delete Firebase statistics and crash reports from your
          installation, email <Mail />; because they are not linked to your name, we may ask for details that help us
          find them, such as when and on which device you played.
        </p>
      </Section>

      <Section n={13} title="International transfers">
        <InternationalTransfers providers="Google" />
      </Section>

      <Section n={14} title="Security">
        <p>
          Data sent to Google goes over encrypted (HTTPS) connections, and your progress is kept in the game&apos;s
          private storage, which other apps cannot read. No system is perfectly secure.
        </p>
      </Section>

      <Section n={15} title="Changes to this policy">
        <p>
          If we change what the game collects (for example by adding purchases, accounts or notifications), we will
          update this page and the date above before that version is released, and update the game&apos;s Data safety
          section on Google Play. See also the{" "}
          <Link href="/apps/cargo-jam/terms" className="text-snl-accent hover:underline">
            Terms of Use
          </Link>
          .
        </p>
      </Section>

      <ContactCard n={16} />
    </AppLegalShell>
  );
}
