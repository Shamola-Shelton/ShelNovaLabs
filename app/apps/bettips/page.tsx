import { ContactCard, Section } from "@/components/legal/AppLegal";
import { BetTipsPage, pageMetadata } from "./Legal";

export const metadata = pageMetadata("", "Find Bet Tips policies, publisher contact details and help with data requests.");

export default function BetTips() {
  return (
    <BetTipsPage page="">
      <Section n={1} title="About Bet Tips">
        <p>
          Bet Tips provides predictions for informational purposes only. It does not accept bets,
          handle stakes or pay winnings. Predictions can be wrong. You can use the app without signing in.
        </p>
      </Section>
      <ContactCard n={2} />
    </BetTipsPage>
  );
}
