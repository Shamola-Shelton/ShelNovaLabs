import type { Metadata } from "next";
import Link from "next/link";
import {
  AppLegalShell,
  B,
  ContactCard,
  List,
  Section,
  TermsGooglePlay,
  TermsLaw,
  TermsWarranty,
} from "@/components/legal/AppLegal";

export const metadata: Metadata = {
  title: "Terms of Use — Ludo: Heist — Battle Royale | ShelNova Labs",
  description: "Terms of Use for Ludo: Heist — Battle Royale by ShelNova Labs Ltd.",
  alternates: { canonical: "/apps/ludo-heist/terms" },
};

const link = "text-snl-accent hover:underline";

export default function LudoHeistTerms() {
  return (
    <AppLegalShell
      app="Ludo: Heist — Battle Royale"
      title="Terms of Use"
      updated="15 December 2026"
      otherHref="/apps/ludo-heist/privacy"
      otherLabel="Privacy Policy"
    >
      <Section n={1} title="Agreement">
        <p>
          These terms are an agreement between you and ShelNova Labs Ltd. (&quot;we&quot;, &quot;us&quot;) for the use
          of <B>Ludo: Heist — Battle Royale</B>{" "}(&quot;the game&quot;). By installing or playing the game you accept
          them. If you do not accept them, do not play. The game is made for players aged 13 and over; if you are under
          18, please read these terms with a parent or guardian and make purchases only with their permission.
        </p>
      </Section>

      <Section n={2} title="The game">
        <p>
          The game is a heist board game for personal, non-commercial entertainment, with matches against bots, on the
          same Wi-Fi and online. We give you a personal, non-exclusive, non-transferable licence to play it on your own
          devices. Signing in with Google is optional; it lets you keep your coins, items and progress on a new phone.
        </p>
      </Section>

      <Section n={3} title="Coins, items and match prizes">
        <p className="mb-3">
          Coins, items, ratings and match prizes are part of the game. They are a licence to use content in the game,
          not property, and they have <B>no real-world value</B>: they cannot be cashed out, exchanged for money or
          anything outside the game, sold or transferred to other players. Entry coins and prizes in matches are paid
          only in game coins, never in money.
        </p>
        <p>
          We may change prices in coins, rewards and limits to keep the game balanced. If we close the game, coins and
          items end with it; we will give notice in the game first where we reasonably can.
        </p>
      </Section>

      <Section n={4} title="Purchases">
        <p className="mb-3">
          You can buy coin packs, Remove ads and Premium with real money through Google Play, at the price shown in the
          game before you confirm. Payments are handled by Google Play under its terms; RevenueCat confirms the purchase
          to us. Remove ads and Premium are one-time purchases for this game.
        </p>
        <p className="mb-3">
          Refunds are handled through Google Play under its refund policy; you can request one from your Google Play
          order history. Nothing in these terms limits your rights under Kenya&apos;s Consumer Protection Act, 2012 or
          other consumer laws that apply to you. If a purchase does not arrive, email us with the date and Google Play
          order number and we will fix it.
        </p>
        <p>
          Purchases are recorded under your player profile on our server. If you use Delete my data, or play as a guest
          and lose your phone without having signed in with Google, purchased coins and items cannot be restored, except
          as Google Play&apos;s own purchase history allows.
        </p>
      </Section>

      <Section n={5} title="Advertising">
        <p>
          The game shows ads served through Google AdMob. Ads you watch for coins are always optional. Remove ads and
          Premium turn off the banner, full-screen ads and bonus videos. Ads come from third parties: we do not control
          their content and are not responsible for the products, sites or services they promote. Do not tamper with the
          game to hide, block or fake ads or ad rewards.
        </p>
      </Section>

      <Section n={6} title="Fair play and conduct online">
        <p className="mb-3">You agree not to:</p>
        <List>
          <li>use cheats, bots, modified versions or other tools to change matches, coins, ratings or purchases</li>
          <li>exploit bugs on purpose, or deliberately lose or leave matches to give coins or rating to someone</li>
          <li>choose a name that is offensive, hateful, sexual, or pretends to be someone else</li>
          <li>harass other players or share their personal information</li>
          <li>attack, overload or try to access our server or other players&apos; data</li>
          <li>decompile or modify the game, or extract its content, except as the law allows</li>
        </List>
        <p className="mt-3">
          We may reset ratings or coins gained unfairly, and may block a player profile from online play for breaking
          these rules. To report a player or a name, email us with the room code and time.
        </p>
      </Section>

      <Section n={7} title="Online service">
        <p>
          Online play, the shop and sign-in need our server and third-party services. We try to keep them running but
          do not promise they will always be available, and we may pause online play for maintenance or require you to
          update the game to keep playing online.
        </p>
      </Section>

      <Section n={8} title="Privacy">
        <p>
          How we handle data is explained in the{" "}
          <Link href="/apps/ludo-heist/privacy" className={link}>
            Privacy Policy
          </Link>
          . You can delete your data at any time; see{" "}
          <Link href="/apps/ludo-heist/delete-data" className={link}>
            how to delete your data
          </Link>
          .
        </p>
      </Section>

      <Section n={9} title="Intellectual property">
        <p>
          The game, its art, models, rules design, sound and the &quot;Ludo: Heist&quot; name belong to ShelNova Labs
          Ltd. Ludo itself is a traditional public-domain board game. Third-party material, such as fonts, is used under
          its own licence.
        </p>
      </Section>

      <Section n={10} title="No warranty and limits on liability">
        <TermsWarranty app="The game" />
      </Section>

      <Section n={11} title="Changes and ending">
        <p>
          We may update, change or stop the game, and may update these terms. Changes are posted on this page with a new
          date; playing after that means you accept them. You can stop at any time by using Delete my data and
          uninstalling the game.
        </p>
      </Section>

      <Section n={12} title="Google Play">
        <TermsGooglePlay />
      </Section>

      <Section n={13} title="Governing law">
        <TermsLaw />
      </Section>

      <ContactCard n={14} />
    </AppLegalShell>
  );
}
