import type { Metadata } from "next";
import { AppLegalShell, B, ContactCard, Ext, List, Mail, Section } from "@/components/legal/AppLegal";

export const metadata: Metadata = {
  title: "Delete Your Data — Tidy Garden: Arrange & Sort | ShelNova Labs",
  description: "How to delete the data of Tidy Garden: Arrange & Sort from your device and from Google Firebase.",
  alternates: { canonical: "/apps/tidy-garden/delete-data" },
};

export default function TidyGardenDeleteData() {
  return (
    <AppLegalShell
      app="Tidy Garden: Arrange & Sort"
      title="Delete Your Data"
      updated="1 January 2027"
      otherHref="/apps/tidy-garden/privacy"
      otherLabel="Privacy Policy"
    >
      <Section n={1} title="Data on your device">
        <p>
          Tidy Garden, published by ShelNova Labs Ltd., has no accounts. To delete your progress, coins and settings, go
          to <B>Settings → Apps → Tidy Garden → Storage → Clear storage</B>, or uninstall the game. Coins you bought are
          lost as well. If you use Google backup, you can delete the backup in your Google account.
        </p>
      </Section>

      <Section n={2} title="Statistics and crash reports">
        <p className="mb-3">
          Email <Mail />{" "}with the subject &quot;Delete Tidy Garden data&quot;. This data is stored under a random number
          and not under your name, so please tell us:
        </p>
        <List>
          <li>your device model and country</li>
          <li>when you installed the game and when you last played</li>
        </List>
        <p className="mt-3">
          We delete what we can match to your device and tell you when it is done. Crash reports are deleted after 90 days
          in any case, and statistics after at most 14 months.
        </p>
      </Section>

      <Section n={3} title="Advertising data">
        <p>
          Delete your advertising ID under <B>Settings → Google → Ads</B>{" "}or <B>Settings → Privacy → Ads</B>. You can manage
          what Google keeps about ads in{" "}
          <Ext href="https://myadcenter.google.com/">My Ad Center</Ext>.
        </p>
      </Section>

      <Section n={4} title="What we must keep">
        <p>
          Purchase records from Google Play are kept as long as tax and accounting law requires. They contain an order
          number, product, price, country and date, and no card or bank details.
        </p>
      </Section>

      <ContactCard n={5} />
    </AppLegalShell>
  );
}
