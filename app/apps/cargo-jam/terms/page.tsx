import type { Metadata } from "next";
import Link from "next/link";
import {
  AppLegalShell,
  B,
  ContactCard,
  List,
  Section,
  TermsAds,
  TermsGooglePlay,
  TermsLaw,
  TermsWarranty,
} from "@/components/legal/AppLegal";

export const metadata: Metadata = {
  title: "Terms of Use — Cargo Jam: Color Sort Puzzle | ShelNova Labs",
  description: "Terms of Use for Cargo Jam: Color Sort Puzzle by ShelNova Labs Ltd.",
  alternates: { canonical: "/apps/cargo-jam/terms" },
};

const link = "text-snl-accent hover:underline";

export default function CargoJamTerms() {
  return (
    <AppLegalShell
      app="Cargo Jam: Color Sort Puzzle"
      title="Terms of Use"
      updated="19 December 2026"
      otherHref="/apps/cargo-jam/privacy"
      otherLabel="Privacy Policy"
    >
      <Section n={1} title="Agreement">
        <p>
          These terms are an agreement between you and ShelNova Labs Ltd. (&quot;we&quot;, &quot;us&quot;) for the use
          of <B>Cargo Jam: Color Sort Puzzle</B>{" "}(&quot;the game&quot;). By installing or playing the game you accept
          them. If you do not accept them, do not play. The game is made for players aged 13 and over; if you are under
          18, please read these terms with a parent or guardian.
        </p>
      </Section>

      <Section n={2} title="The game">
        <p>
          Cargo Jam is a puzzle game in which you load stacks of containers onto trucks by colour, for personal,
          non-commercial entertainment. We give you a personal, non-exclusive, non-transferable licence to play it on
          your own devices.
        </p>
      </Section>

      <Section n={3} title="Coins and boosters">
        <p>
          Coins and the Undo, Shuffle and Extra Slot boosters are part of the game. You earn them by playing, from free
          chests, or by choosing to watch rewarded ads; they cannot be bought with money. They have no money value,
          cannot be sold, exchanged for money or transferred, and are stored only on your device, so they are lost if
          you clear the game&apos;s data or uninstall it. We may rebalance prices, rewards and daily limits.
        </p>
      </Section>

      <Section n={4} title="Advertising">
        <TermsAds />
      </Section>

      <Section n={5} title="Fair use">
        <p className="mb-3">You agree not to:</p>
        <List>
          <li>decompile or modify the game, or extract its levels, models or artwork, except as the law allows</li>
          <li>republish the game&apos;s levels or solutions as a collection</li>
          <li>use cheats or tools that change coins, boosters, progress or ad rewards</li>
        </List>
      </Section>

      <Section n={6} title="Privacy">
        <p>
          How the game and its service providers handle data is explained in the{" "}
          <Link href="/apps/cargo-jam/privacy" className={link}>
            Privacy Policy
          </Link>
          .
        </p>
      </Section>

      <Section n={7} title="Intellectual property">
        <p>
          The game, its levels, 3D models, design and the &quot;Cargo Jam&quot; name belong to ShelNova Labs Ltd.
          Third-party software included in the game is used under its own licence.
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

      <ContactCard n={12} />
    </AppLegalShell>
  );
}
