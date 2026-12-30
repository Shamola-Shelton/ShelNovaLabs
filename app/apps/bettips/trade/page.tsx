import { ContactCard, Mail, Section } from "@/components/legal/AppLegal";
import { BetTipsPage, pageMetadata } from "../Legal";

export const metadata = pageMetadata("trade", "Publisher details, support contacts and trademark enquiries for Bet Tips.");

export default function TraderInformation() {
  return (
    <BetTipsPage page="trade">
      <Section n={1} title="Publisher">
        <p>
          ShelNova Labs Ltd. publishes Bet Tips from Nairobi, Kenya. For support or a complaint,
          write to <Mail /> with “Bet Tips” in the subject line. Include the app version and
          a description of what happened. Leave out passwords and payment details.
        </p>
      </Section>
      <Section n={2} title="Names, logos and trademarks">
        <p>
          Third-party names and logos belong to their respective owners. A reference to a team,
          league or service does not imply endorsement. To report a rights issue, send us the
          name of the rights holder, the material in question and where it appears.
        </p>
      </Section>
      <ContactCard n={3} />
    </BetTipsPage>
  );
}
