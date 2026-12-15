import type { Metadata } from "next";
import Link from "next/link";
import { AppLegalShell, B, ContactCard, List, Mail, Section } from "@/components/legal/AppLegal";

export const metadata: Metadata = {
  title: "Delete Your Data — Ludo: Heist — Battle Royale | ShelNova Labs",
  description:
    "How to delete your Ludo: Heist — Battle Royale data and Google sign-in link, on your device and on our server.",
  alternates: { canonical: "/apps/ludo-heist/delete-data" },
};

const link = "text-snl-accent hover:underline";

export default function LudoHeistDeleteData() {
  return (
    <AppLegalShell
      app="Ludo: Heist — Battle Royale"
      title="Delete Your Data"
      updated="15 December 2026"
      otherHref="/apps/ludo-heist/privacy"
      otherLabel="Privacy Policy"
    >
      <Section n={1} title="Delete everything from the game">
        <p className="mb-3">
          This page is for <B>Ludo: Heist — Battle Royale</B>, published by ShelNova Labs Ltd. The quickest way to
          delete your data, including the link to your Google account if you signed in, is in the game:
        </p>
        <ol className="list-decimal list-inside space-y-2 ml-2">
          <li>Make sure the phone is connected to the internet.</li>
          <li>
            Open the game and go to <B>Settings → What is stored?</B>
          </li>
          <li>
            Tap <B>DELETE MY DATA</B>, then tap <B>TAP AGAIN TO DELETE EVERYTHING</B>{" "}to confirm.
          </li>
        </ol>
        <p className="mt-3">This works the same whether you play as a guest or signed in with Google.</p>
      </Section>

      <Section n={2} title="What is deleted">
        <List>
          <li>On your device: level, results, missions, settings, coins and items, and your player ID.</li>
          <li>
            On our server, straight away: your player profile (ID, scrambled secret, name, looks, rating), your coins and
            items, Premium and Remove ads status, saved progress, and the scrambled link to your Google account.
          </li>
          <li>
            Diagnostics: collection stops, reports not yet sent are deleted and the Firebase random number is reset, so
            later data cannot be linked to earlier data.
          </li>
        </List>
        <p className="mt-3">
          Deleting is permanent. Coins, items, Premium and Remove ads cannot be restored afterwards. The game then starts
          fresh with a new random player ID.
        </p>
      </Section>

      <Section n={3} title="What is kept">
        <List>
          <li>
            Purchase receipts held by Google Play and RevenueCat, for as long as payment and tax law requires. They are
            under a separate buyer ID, and we no longer hold the link to your player profile.
          </li>
          <li>
            Diagnostics already sent, which carry no name or player ID, until they expire (Crashlytics after 90 days,
            Analytics within at most 14 months).
          </li>
          <li>
            Data held by Google for ads. Delete or reset your advertising ID in Android settings (Settings → Google → Ads)
            or use <a href="https://myadcenter.google.com/" className={link} target="_blank" rel="noopener noreferrer">Google&apos;s My Ad Center</a>.
          </li>
          <li>
            Any copy in your own Android backup, which we cannot see. Manage it in your Google account (Google Drive →
            Backups).
          </li>
        </List>
      </Section>

      <Section n={4} title="If you no longer have the game or the phone">
        <p className="mb-3">
          <B>If you signed in with Google:</B>{" "}install the game again, sign in with the same Google account and choose
          to continue with your existing profile, then use Delete my data as above. This erases the profile and the
          Google link.
        </p>
        <p className="mb-3">
          <B>If you played as a guest:</B>{" "}your server profile is tied only to a random ID that was stored on the old
          phone, and holds no name or contact details from outside the game. We cannot match it to you, so it cannot be
          deleted on request. It is erased automatically after a year without online play.
        </p>
        <p>
          If you need help, or want to ask about your data, email <Mail />{" "}with the subject &quot;Ludo: Heist data
          deletion&quot;. We answer within the time the law allows. See the{" "}
          <Link href="/apps/ludo-heist/privacy" className={link}>
            Privacy Policy
          </Link>{" "}
          for everything the game handles.
        </p>
      </Section>

      <ContactCard n={5} />
    </AppLegalShell>
  );
}
