import Link from "next/link";
import { ContactCard, Ext, Mail, Section } from "@/components/legal/AppLegal";
import { BetTipsPage, pageMetadata } from "../Legal";

export const metadata = pageMetadata("privacy", "How Bet Tips handles optional sign-in, Firebase, ads, support requests and account deletion.");

export default function Privacy() {
  return (
    <BetTipsPage page="privacy">
      <Section n={1} title="Who handles your information">
        <p>
          ShelNova Labs Ltd. in Nairobi, Kenya is responsible for personal data processed through
          Bet Tips, our predictions app. You can use the app without signing in.
          We do not use Firebase Analytics or other in-app usage analytics.
        </p>
      </Section>
      <Section n={2} title="Optional sign-in and Firebase">
        <p>
          If you sign in, we use an account identifier and any details shared by your sign-in
          provider, such as your email address or display name, to identify your account and
          manage access. Bet Tips uses Google Firebase. Depending on the feature, Firebase may
          process identifiers, IP addresses and technical request data to operate and secure
          the service, including when you use the app as a guest. See{" "}
          <Ext href="https://firebase.google.com/support/privacy">Firebase privacy and security</Ext>.
        </p>
      </Section>
      <Section n={3} title="Advertising">
        <p>
          Ads can appear whether or not you sign in. Advertising providers may process your IP
          address, approximate location inferred from it, device information, advertising ID and
          ad views or clicks to deliver and measure ads, limit repetition and detect fraud.
          Ad measurement is separate from app usage analytics.
        </p>
        <p className="mt-3">
          Where available, use the consent choices shown in the app or your device’s advertising
          privacy settings to limit personalization. You may still see ads.
        </p>
      </Section>
      <Section n={4} title="Support, sharing and retention">
        <p>
          If you email us, we use your address and message to respond. We keep support correspondence
          as needed to resolve your request and related disputes. Account data is kept while your
          account is active and until deletion, subject to legal or security requirements.
        </p>
        <p className="mt-3">
          Hosting, sign-in, email and advertising providers may process relevant data outside your
          country and retain service logs under their own policies. We may also disclose information
          when required by law.
        </p>
      </Section>
      <Section n={5} title="Your choices and rights">
        <p>
          Email <Mail /> to request access, correction or deletion, object to processing or withdraw
          consent where it applies. See{" "}
          <Link className="text-snl-accent hover:underline" href="/apps/bettips/delete-data">
            how to delete your Bet Tips account or data
          </Link>. You may also contact your local privacy authority or Kenya’s{" "}
          <Ext href="https://www.odpc.go.ke/">Office of the Data Protection Commissioner</Ext>.
        </p>
      </Section>
      <Section n={6} title="Children and policy updates">
        <p>
          If you believe a child has shared personal
          information with us, please contact us so we can investigate and remove it.
          We will post policy changes here and update the date above.
        </p>
      </Section>
      <ContactCard n={7} />
    </BetTipsPage>
  );
}
