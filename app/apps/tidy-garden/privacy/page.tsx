import type { Metadata } from "next";
import Link from "next/link";
import { AppLegalShell, B, ContactCard, Ext, List, Mail, Section } from "@/components/legal/AppLegal";

export const metadata: Metadata = {
  title: "Privacy Policy — Tidy Garden: Arrange & Sort | ShelNova Labs",
  description:
    "Privacy Policy for Tidy Garden: Arrange & Sort by ShelNova Labs Ltd. No account, no ads and no analytics. Your progress stays on your device.",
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
          <li>Your progress, coins and settings are saved on your device. We do not receive them.</li>
          <li>The game has no ads, no in-app purchases and no analytics service.</li>
          <li>We do not sell or share personal data.</li>
        </List>
      </Section>

      <Section n={3} title="Data that stays on your device">
        <p className="mb-3">The game saves the following in its own storage, so you can go on where you stopped:</p>
        <List>
          <li>for each level: stars, the fewest slots used, and the golden lemons and photo pieces you found</li>
          <li>your coins and the place you played last</li>
          <li>which level you lost last and how often in a row, so the game can offer more free hints</li>
          <li>your sound and vibration settings</li>
        </List>
        <p className="mt-3">
          If backup is switched on for your device, Android may include this data in your own Google backup. We have no
          access to that backup.
        </p>
      </Section>

      <Section n={4} title="Data we collect">
        <p className="mb-3">
          We do not collect personal data through the game, and we run no server that it talks to. It is made with the
          Unity engine, and we have switched off Unity&apos;s analytics, advertising, crash reporting and purchasing
          services.
        </p>
        <p>
          <B>Google Play.</B>{" "}When you install the game from Google Play, Google handles your data under the{" "}
          <Ext href="https://policies.google.com/privacy">Google Privacy Policy</Ext>. Google shows us statistics such
          as the number of installs by country and device model, and, if you have agreed to share diagnostics on your
          device, technical reports about crashes. If you write a review, we see the name and text you publish with it.
        </p>
      </Section>

      <Section n={5} title="Device permissions">
        <p>
          The game uses vibration for light feedback, which you can turn off in the game. It does not use your location,
          contacts, camera, microphone, photos or files.
        </p>
      </Section>

      <Section n={6} title="When you write to us">
        <p>
          If you email us, we receive your address and what you write. We use them only to answer you and solve the
          problem, which is our legitimate interest and yours, and delete the messages when they are no longer needed
          for that or required by law. Our email providers process them for us and may do so outside Kenya, under their
          data protection terms.
        </p>
      </Section>

      <Section n={7} title="Children">
        <p>
          Tidy Garden is made for players aged 13 and over and is not directed at children under 13. The game does not
          ask anyone for personal data. If you have a concern as a parent or guardian, email <Mail />{" "}and we will help.
        </p>
      </Section>

      <Section n={8} title="Deleting your data">
        <p>
          Everything the game saved goes when you clear its storage (Settings → Apps → Tidy Garden → Storage → Clear
          storage) or uninstall it. A Google backup, if you use one, is managed in your Google account. There is no
          account to delete, and we hold no copy of your progress. To have your emails to us deleted, write to <Mail />.
        </p>
      </Section>

      <Section n={9} title="Your rights">
        <p className="mb-3">
          Under Kenya&apos;s Data Protection Act, 2019 you have the right to be told how your personal data is used, to
          access it, to object to its use, to have it corrected and to have it deleted. People in other places, for
          example under the EU or UK GDPR, have similar rights. To use any of them, email <Mail />. We may ask for
          information to confirm that the request is genuine.
        </p>
        <p>
          If you are not satisfied with our answer, you can complain to the{" "}
          <Ext href="https://www.odpc.go.ke/">Office of the Data Protection Commissioner</Ext>{" "}in Kenya, or to the
          data protection authority where you live.
        </p>
      </Section>

      <Section n={10} title="Security">
        <p>
          Your progress stays in the storage that Android sets aside for the game. Because we do not receive it, there
          is no copy with us that could be lost or stolen. Anyone who can unlock your device can open the game.
        </p>
      </Section>

      <Section n={11} title="Changes to this policy">
        <p>
          If a later version adds ads, purchases, statistics or accounts, we will update this page and the date above,
          and the Data safety section on Google Play, before that version is released. See also the{" "}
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

      <ContactCard n={12} />
    </AppLegalShell>
  );
}
