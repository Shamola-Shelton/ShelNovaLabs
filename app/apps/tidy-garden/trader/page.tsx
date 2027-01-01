import type { Metadata } from "next";
import { AppLegalShell, B, ContactCard, Mail, Section } from "@/components/legal/AppLegal";

export const metadata: Metadata = {
  title: "Trader Information — Tidy Garden: Arrange & Sort | ShelNova Labs",
  description: "Publisher, contact details, support and rights enquiries for Tidy Garden: Arrange & Sort.",
  alternates: { canonical: "/apps/tidy-garden/trader" },
};

export default function TidyGardenTrader() {
  return (
    <AppLegalShell
      app="Tidy Garden: Arrange & Sort"
      title="Trader Information"
      updated="1 January 2027"
      otherHref="/apps/tidy-garden/privacy"
      otherLabel="Privacy Policy"
    >
      <Section n={1} title="Publisher">
        <p>
          <B>Tidy Garden: Arrange &amp; Sort</B>{" "}is published by ShelNova Labs Ltd., a company based in Nairobi, Kenya.
          We offer the game as a business, so we act as a trader towards people who download it.
        </p>
      </Section>

      <Section n={2} title="Support and complaints">
        <p>
          Write to <Mail />{" "}with &quot;Tidy Garden&quot; in the subject line. Tell us your device, the version of the
          game and what happened. Please do not send passwords or payment details.
        </p>
      </Section>

      <Section n={3} title="Price, ads and purchases">
        <p>
          The game is free to download and play. It shows ads and offers optional in-app purchases, with no
          subscriptions. Google Play shows the full price before you confirm a purchase and takes the payment.
        </p>
      </Section>

      <Section n={4} title="Your consumer rights">
        <p>
          Nothing on this page or in our Terms of Use limits the rights that consumer law gives you where you live.
        </p>
      </Section>

      <Section n={5} title="Rights and trademark enquiries">
        <p>
          If you believe that something in the game infringes your rights, send us the name of the rights holder, a
          description of the material and where it appears, and we will look into it.
        </p>
      </Section>

      <ContactCard n={6} />
    </AppLegalShell>
  );
}
