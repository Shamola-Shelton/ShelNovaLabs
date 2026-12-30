import { ContactCard, Ext, Section } from "@/components/legal/AppLegal";
import { BetTipsPage, pageMetadata } from "../Legal";

export const metadata = pageMetadata("terms", "Eligibility, prediction risks and permitted use of Bet Tips by ShelNova Labs Ltd.");

export default function Terms() {
  return (
    <BetTipsPage page="terms">
      <Section n={1} title="Who can use Bet Tips">
        <p>
          By using Bet Tips you agree to these terms with ShelNova Labs Ltd. Use the app only where
          permitted and follow any age restrictions that apply in your location.
        </p>
      </Section>
      <Section n={2} title="Predictions only">
        <p>
          Bet Tips provides predictions only. You cannot place bets, deposit stakes or collect winnings
          through the app. Information can be delayed or incorrect. No outcome is guaranteed. If you choose to bet elsewhere,
          you are responsible for that decision and could lose your entire stake.
        </p>
        <p className="mt-3">
          Never borrow to bet or chase losses. If gambling affects your finances or wellbeing, stop
          and seek support. Learn more about{" "}
          <Ext href="https://www.who.int/news-room/fact-sheets/detail/gambling">gambling harms</Ext>.
        </p>
      </Section>
      <Section n={3} title="Personal use">
        <p>
          You may use Bet Tips for personal purposes. Do not resell our content, interfere with the
          service or present our predictions as guaranteed outcomes. Other services you choose to
          use have their own terms and privacy policies.
        </p>
      </Section>
      <Section n={4} title="Changes and your rights">
        <p>
          Availability and features can change. We publish revised terms here with an updated date.
          If you disagree with them, stop using the app. These terms preserve all rights and remedies
          that apply to you under mandatory consumer law.
        </p>
      </Section>
      <ContactCard n={5} />
    </BetTipsPage>
  );
}
