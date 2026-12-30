import { B, CONTACT_EMAIL, Mail, Section } from "@/components/legal/AppLegal";
import { BetTipsPage, pageMetadata } from "../Legal";

export const metadata = pageMetadata("delete-data", "Request deletion of your Bet Tips account and associated data from ShelNova Labs Ltd.");

export default function DeleteData() {
  return (
    <BetTipsPage page="delete-data">
      <Section n={1} title="Request account or data deletion">
        <p>
          Email ShelNova Labs Ltd. at <Mail /> with the subject <B>Bet Tips deletion request</B>.
          If possible, use the email linked to your account. Tell us whether to delete your entire
          account or only specific data, such as a support message. We may need to verify ownership.
          Never send a password or verification code.
        </p>
        <a className="inline-block mt-4 text-snl-accent hover:underline"
          href={`mailto:${CONTACT_EMAIL}?subject=Bet%20Tips%20deletion%20request`}>
          Start a deletion request →
        </a>
      </Section>
      <Section n={2} title="What happens after verification">
        <p>
          For full deletion, we remove your Bet Tips account, its sign-in link and associated
          personal data under our control. You lose access to the account. This does not delete
          your account with a separate sign-in provider. We may keep limited records for as long
          as required by law or needed to resolve a dispute or prevent abuse.
        </p>
      </Section>
      <Section n={3} title="Guest and device data">
        <p>
          To clear local data, clear Bet Tips storage in your device settings or delete the app.
          Uninstalling alone does not close an online account. Guests can also email us about
          records we can identify. Advertising providers may hold separate records under their
          own policies.
        </p>
      </Section>
    </BetTipsPage>
  );
}
