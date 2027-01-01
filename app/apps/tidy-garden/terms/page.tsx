import type { Metadata } from "next";
import Link from "next/link";
import {
  AppLegalShell,
  B,
  ContactCard,
  Ext,
  List,
  Mail,
  Section,
  TermsAds,
  TermsGooglePlay,
  TermsLaw,
  TermsWarranty,
} from "@/components/legal/AppLegal";

export const metadata: Metadata = {
  title: "Terms of Use — Tidy Garden: Arrange & Sort | ShelNova Labs",
  description: "Terms of Use for Tidy Garden: Arrange & Sort by ShelNova Labs Ltd.",
  alternates: { canonical: "/apps/tidy-garden/terms" },
};

const link = "text-snl-accent hover:underline";

export default function TidyGardenTerms() {
  return (
    <AppLegalShell
      app="Tidy Garden: Arrange & Sort"
      title="Terms of Use"
      updated="1 January 2027"
      otherHref="/apps/tidy-garden/privacy"
      otherLabel="Privacy Policy"
    >
      <Section n={1} title="Agreement">
        <p>
          These terms are an agreement between you and ShelNova Labs Ltd. (&quot;we&quot;, &quot;us&quot;) for the use
          of <B>Tidy Garden: Arrange &amp; Sort</B>{" "}(&quot;the game&quot;). By installing or playing the game you
          accept them. If you do not accept them, do not play. The game is made for players aged 13 and over; if you
          are under 18, please read these terms with a parent or guardian.
        </p>
      </Section>

      <Section n={2} title="The game">
        <p>
          Tidy Garden is a puzzle game in which you find things in an untidy garden and sort them into boxes, for
          personal, non-commercial entertainment. We give you a personal, non-exclusive, non-transferable licence to
          play it on your own devices.
        </p>
      </Section>

      <Section n={3} title="Coins and help">
        <p>
          You earn coins by finishing levels, and you can also buy them. You spend them on hints, answers, slots and
          boxes inside the game. Coins have no money value outside the game and cannot be sold, exchanged for money or
          transferred. They are stored only on your device, so they are lost if you clear the game&apos;s data or uninstall it
          without a device backup. We may change prices and rewards in later versions.
        </p>
      </Section>

      <Section n={4} title="Purchases">
        <p className="mb-3">
          The game is free, and every level can be played without buying anything. Optional purchases are made through
          Google Play, which shows the price before you confirm and takes the payment. You get what you bought as soon
          as Google Play confirms it. If you are under 18, ask a parent or guardian first.
        </p>
        <p>
          Refunds follow{" "}
          <Ext href="https://support.google.com/googleplay/answer/2479637">Google Play&apos;s refund policy</Ext>{" "}and the
          consumer law where you live. If a purchase does not arrive, email <Mail />{" "}with the order number. Lasting
          purchases can be restored with the same Google account. Coins are used up and cannot be restored after you
          uninstall the game.
        </p>
      </Section>

      <Section n={5} title="Advertising">
        <TermsAds />
      </Section>

      <Section n={6} title="Fair use">
        <p className="mb-3">You agree not to:</p>
        <List>
          <li>decompile or modify the game, or extract its levels or artwork, except as the law allows</li>
          <li>use cheats or tools that change coins, purchases, progress or ad rewards</li>
          <li>publish the game, its levels or its artwork as your own</li>
        </List>
        <p className="mt-3">You are welcome to stream, record and share yourself playing.</p>
      </Section>

      <Section n={7} title="Intellectual property">
        <p>
          The game, its levels, artwork, sounds and design belong to ShelNova Labs Ltd. or are used under licence.
          Third-party software, fonts and models included in the game stay under their own licences.
        </p>
      </Section>

      <Section n={8} title="No warranty and limits on liability">
        <TermsWarranty app="The game" />
      </Section>

      <Section n={9} title="Changes and ending">
        <p>
          We may update, change or stop the game, and may update these terms. Changes are posted on this page with a new
          date; playing after that means you accept them. You can stop at any time by uninstalling the game.
        </p>
      </Section>

      <Section n={10} title="Google Play">
        <TermsGooglePlay />
      </Section>

      <Section n={11} title="Governing law">
        <TermsLaw />
      </Section>

      <Section n={12} title="Privacy">
        <p>
          How the game and Google handle data is explained in the{" "}
          <Link href="/apps/tidy-garden/privacy" className={link}>
            Privacy Policy
          </Link>
          .
        </p>
      </Section>

      <ContactCard n={13} />
    </AppLegalShell>
  );
}
