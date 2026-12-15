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
  title: "Terms of Use — Rebus Puzzle | ShelNova Labs",
  description: "Terms of Use for Rebus Puzzle by ShelNova Labs Ltd.",
  alternates: { canonical: "/apps/rebus-puzzle/terms" },
};

const link = "text-snl-accent hover:underline";

export default function RebusTerms() {
  return (
    <AppLegalShell
      app="Rebus Puzzle"
      title="Terms of Use"
      updated="15 December 2026"
      otherHref="/apps/rebus-puzzle/privacy"
      otherLabel="Privacy Policy"
    >
      <Section n={1} title="Agreement">
        <p>
          These terms are an agreement between you and ShelNova Labs Ltd. (&quot;we&quot;, &quot;us&quot;) for the use
          of <B>Rebus Puzzle</B>{" "}(&quot;the game&quot;). By installing or playing the game you accept them. If you do
          not accept them, do not play. The game is made for players aged 13 and over; if you are under 18, please read
          these terms with a parent or guardian.
        </p>
      </Section>

      <Section n={2} title="The game">
        <p>
          Rebus Puzzle is a picture word-puzzle game with levels and a daily puzzle, for personal, non-commercial
          entertainment. We give you a personal, non-exclusive, non-transferable licence to play it on your own devices.
        </p>
      </Section>

      <Section n={3} title="Coins, hints and streaks">
        <p>
          Coins, hints, stars and streaks are part of the game. They have no money value, cannot be bought, sold,
          exchanged for money or transferred, and are stored only on your device, so they are lost if you clear the
          game&apos;s data or uninstall it. We may rebalance how many coins things cost or give.
        </p>
      </Section>

      <Section n={4} title="Advertising">
        <TermsAds />
      </Section>

      <Section n={5} title="Fair use">
        <p className="mb-3">You agree not to:</p>
        <List>
          <li>decompile or modify the game, or extract its puzzles, answers or artwork, except as the law allows</li>
          <li>republish the puzzle set or answers as a collection</li>
          <li>use cheats or tools that change coins, progress or ad rewards</li>
        </List>
      </Section>

      <Section n={6} title="Privacy">
        <p>
          How the game and its ad provider handle data is explained in the{" "}
          <Link href="/apps/rebus-puzzle/privacy" className={link}>
            Privacy Policy
          </Link>
          .
        </p>
      </Section>

      <Section n={7} title="Intellectual property">
        <p>
          The game, its puzzles and design and the &quot;Rebus Puzzle&quot; app belong to ShelNova Labs Ltd. Third-party
          material, such as Twemoji graphics (CC BY 4.0) and open-licence fonts, is used under its own licence and
          credited in the game under Settings → Credits and licences.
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
