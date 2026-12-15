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
  title: "Terms of Use — Borderline: Guess the Country | ShelNova Labs",
  description: "Terms of Use for Borderline: Guess the Country by ShelNova Labs Ltd.",
  alternates: { canonical: "/apps/borderline/terms" },
};

const link = "text-snl-accent hover:underline";

export default function BorderlineTerms() {
  return (
    <AppLegalShell
      app="Borderline: Guess the Country"
      title="Terms of Use"
      updated="15 December 2026"
      otherHref="/apps/borderline/privacy"
      otherLabel="Privacy Policy"
    >
      <Section n={1} title="Agreement">
        <p>
          These terms are an agreement between you and ShelNova Labs Ltd. (&quot;we&quot;, &quot;us&quot;) for the use
          of <B>Borderline: Guess the Country</B>{" "}(&quot;Borderline&quot;, &quot;the game&quot;). By installing or
          playing the game you accept them. If you do not accept them, do not play. The game is made for players aged 13
          and over; if you are under 18, please read these terms with a parent or guardian.
        </p>
      </Section>

      <Section n={2} title="The game">
        <p className="mb-3">
          Borderline is a geography guessing game with a daily puzzle and levels, for personal, non-commercial
          entertainment. We give you a personal, non-exclusive, non-transferable licence to play it on your own devices.
        </p>
        <p>
          Maps, borders, names and distances are simplified for play. They are not authoritative, and showing a border
          or name does not express any view on disputed territories.
        </p>
      </Section>

      <Section n={3} title="Coins, streaks and reminders">
        <p>
          Coins, stars and streaks are part of the game. They have no money value, cannot be bought, sold, exchanged for
          money or transferred, and are stored only on your device, so they are lost if you clear the game&apos;s data
          or uninstall it. Reminders are optional and depend on your device; we do not guarantee they arrive on time.
        </p>
      </Section>

      <Section n={4} title="Advertising">
        <TermsAds />
      </Section>

      <Section n={5} title="Fair use">
        <p className="mb-3">You agree not to:</p>
        <List>
          <li>decompile or modify the game, or extract its puzzles or artwork, except as the law allows</li>
          <li>use cheats or tools that change coins, progress or ad rewards</li>
        </List>
      </Section>

      <Section n={6} title="Privacy">
        <p>
          How the game and its ad provider handle data is explained in the{" "}
          <Link href="/apps/borderline/privacy" className={link}>
            Privacy Policy
          </Link>
          .
        </p>
      </Section>

      <Section n={7} title="Intellectual property">
        <p>
          The game, its design and the &quot;Borderline&quot; name belong to ShelNova Labs Ltd. Third-party material is
          used under its own licence and credited in the game: map data from Natural Earth (public domain), country names
          from mledoze/countries (ODbL 1.0), flags from flag-icons (MIT), and open-licence fonts.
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
