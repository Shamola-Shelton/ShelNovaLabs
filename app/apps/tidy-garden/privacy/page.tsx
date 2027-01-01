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
  title: "Privacy Policy — Tidy Garden: Arrange & Sort | ShelNova Labs",
  description:
    "Privacy Policy for Tidy Garden: Arrange & Sort by ShelNova Labs Ltd. Progress stays on your device; Google Firebase statistics, Google AdMob ads and optional Google Play purchases.",
  alternates: { canonical: "/apps/tidy-garden/privacy" },
};

const link = "text-snl-accent hover:underline";

export default function TidyGardenPrivacyPolicy() {
  return (
    <AppLegalShell
      app="Tidy Garden: Arrange & Sort"
      title="Privacy Policy"
      updated="1 January 2027"
      otherHref="/apps/tidy-garden/terms"
      otherLabel="Terms of Use"
    >
      <Section n={1} title="Who we are">
        <p>
          ShelNova Labs Ltd., a company based in Nairobi, Kenya (&quot;we&quot;, &quot;us&quot;), publishes{" "}
          <B>Tidy Garden: Arrange &amp; Sort</B>{" "}(&quot;the game&quot;), a sorting puzzle game for Android. This policy
          explains what data the game handles and the choices you have. We are responsible for it under Kenya&apos;s
          Data Protection Act, 2019.
        </p>
      </Section>

      <Section n={2} title="Summary">
        <List>
          <li>No account and no sign-up. We never ask for your name, email or phone number.</li>
          <li>Your progress, coins and settings are saved on your device. We do not receive a copy.</li>
          <li>Google Firebase collects gameplay statistics and crash reports under a random installation number.</li>
          <li>Google AdMob shows ads and collects device identifiers and approximate location for them.</li>
          <li>Purchases are optional and handled by Google Play. We never see your card or bank details.</li>
          <li>We do not sell personal data for money.</li>
        </List>
      </Section>

      <Section n={3} title="Data that stays on your device">
        <p className="mb-3">The game saves the following in its own storage, so you can go on where you stopped:</p>
        <List>
          <li>for each level: stars, the fewest slots used, and the golden lemons and photo pieces you found</li>
          <li>your coins, what you bought, and the place you played last</li>
          <li>which level you lost last and how often in a row, so the game can offer more free hints</li>
          <li>your sound and vibration settings</li>
        </List>
        <p className="mt-3">
          If backup is switched on for your device, Android may include this data in your own Google backup. We have no
          access to that backup.
        </p>
      </Section>

      <Section n={4} title="Gameplay statistics and crash reports (Google Firebase)">
        <p className="mb-3">
          The game uses Google Firebase Analytics and Firebase Crashlytics. They work with a random number that Firebase
          makes for this installation and collect:
        </p>
        <List>
          <li>levels started, won and lost, and the hints, help and coins used in them</li>
          <li>which ads were offered and shown, and which purchases were made, with product and price</li>
          <li>when and how long the game is played</li>
          <li>device model, Android version, language, app version and country, worked out from the IP address</li>
          <li>if the game crashes, a technical error report with the state of the device at that moment</li>
        </List>
        <p className="mt-3">
          We use this to find levels that are too hard or too easy, to decide how often ads appear, and to fix crashes.
          It does not include your name or contact details, and we do not use it to identify you.
        </p>
      </Section>

      <Section n={5} title="Advertising">
        <AdMobDisclosure
          formats={
            <>
              full-screen ads between some levels, and optional rewarded ads that give you help in a level.
            </>
          }
          settingsPath="Pause menu → Privacy options"
          rating="T (Teen)"
        />
      </Section>

      <Section n={6} title="In-app purchases">
        <p>
          You can play the whole game without buying anything. If you do buy something, Google Play takes the payment
          under its own terms. The game receives a confirmation of what was bought, so it can give it to you and restore
          it later. We can see orders in Google Play, with an order number, product, price, country and date, which we
          need for support, refunds and our accounts. We do not receive your card or bank details.
        </p>
      </Section>

      <Section n={7} title="Device permissions">
        <p>
          The game uses internet access and network state (for ads, purchases, statistics and crash reports), the
          advertising ID (for ads and statistics), Google Play billing (for purchases) and vibration, which you can turn
          off in the game. The levels can be played offline. The game does not use your precise location, contacts,
          camera, microphone, photos or files.
        </p>
      </Section>

      <Section n={8} title="Why we use data (legal bases)">
        <LegalBases appData="saving your progress and delivering what you buy" />
        <p className="mt-3">
          Gameplay statistics and crash reports are based on our legitimate interest in keeping the game fair and
          working, or on your consent where the law requires it. You can object by emailing <Mail />. We keep purchase
          records because tax and accounting law requires it.
        </p>
      </Section>

      <Section n={9} title="Who receives data">
        <p className="mb-3">
          Data leaves your device only to Google: Firebase, AdMob with its consent form, and Google Play. AdMob may pass
          data to advertising partners, as Google explains here:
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

      <Section n={10} title="When you write to us">
        <p>
          If you email us, we receive your address and what you write. We use them only to answer you and solve the
          problem, which is our legitimate interest and yours, and delete the messages when they are no longer needed
          for that or required by law. Our email providers process them for us and may do so outside Kenya, under their
          data protection terms.
        </p>
      </Section>

      <Section n={11} title="Children">
        <p>
          Tidy Garden is made for players aged 13 and over and is not directed at children under 13. We do not knowingly
          collect personal data from children under 13. If you are under 18, please play with the knowledge of a parent
          or guardian, and ask them before you buy anything. A parent or guardian can require a password for purchases in
          Google Play and delete the advertising ID in the device settings. If you have a concern, email <Mail />{" "}and we
          will help.
        </p>
      </Section>

      <Section n={12} title="How long data is kept">
        <List>
          <li>Data on your device stays until you clear the game&apos;s storage or uninstall it.</li>
          <li>Crash reports are deleted after 90 days, and statistics after at most 14 months.</li>
          <li>Purchase records are kept as long as tax and accounting law requires.</li>
          <li>Google keeps data for ads according to its own policies.</li>
        </List>
      </Section>

      <Section n={13} title="Deleting your data">
        <p>
          The steps for your device and for statistics held by Firebase are on the{" "}
          <Link href="/apps/tidy-garden/delete-data" className={link}>
            data deletion page
          </Link>
          . There is no account to delete.
        </p>
      </Section>

      <Section n={14} title="Your rights">
        <YourRights
          handled={
            <>
              Your progress is only on your device. For statistics, crash reports and purchase records, write to us.
            </>
          }
        />
      </Section>

      <Section n={15} title="International transfers">
        <InternationalTransfers providers="Google" />
      </Section>

      <Section n={16} title="Security">
        <p>
          Data sent to Google goes over encrypted connections. Your progress stays in the storage that Android sets aside
          for the game. No system is perfectly secure.
        </p>
      </Section>

      <Section n={17} title="Changes to this policy">
        <p>
          If we change what the game collects, we will update this page and the date above, and the Data safety section
          on Google Play, before that version is released. See also the{" "}
          <Link href="/apps/tidy-garden/terms" className={link}>
            Terms of Use
          </Link>{" "}
          and the{" "}
          <Link href="/apps/tidy-garden/trader" className={link}>
            trader information
          </Link>
          .
        </p>
      </Section>

      <ContactCard n={18} />
    </AppLegalShell>
  );
}
