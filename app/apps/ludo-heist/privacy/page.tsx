import type { Metadata } from "next";
import Link from "next/link";
import {
  AdMobDisclosure,
  AppLegalShell,
  B,
  ContactCard,
  Ext,
  GoogleLinks,
  InternationalTransfers,
  List,
  Mail,
  Section,
  YourRights,
} from "@/components/legal/AppLegal";

export const metadata: Metadata = {
  title: "Privacy Policy — Ludo: Heist — Battle Royale | ShelNova Labs",
  description:
    "Privacy Policy for Ludo: Heist — Battle Royale by ShelNova Labs Ltd. Online play, optional Google sign-in, purchases, opt-in diagnostics and AdMob ads.",
  alternates: { canonical: "/apps/ludo-heist/privacy" },
};

const link = "text-snl-accent hover:underline";

export default function LudoHeistPrivacyPolicy() {
  return (
    <AppLegalShell
      app="Ludo: Heist — Battle Royale"
      title="Privacy Policy"
      updated="15 December 2026"
      otherHref="/apps/ludo-heist/terms"
      otherLabel="Terms of Use"
    >
      <Section n={1} title="Who we are">
        <p>
          ShelNova Labs Ltd., a company based in Nairobi, Kenya (&quot;we&quot;, &quot;us&quot;), publishes{" "}
          <B>Ludo: Heist — Battle Royale</B>{" "}(&quot;the game&quot;), a heist board game with bot, same Wi-Fi and
          online matches. We are the data controller for the game under Kenya&apos;s Data Protection Act, 2019. This
          policy explains what data the game handles, why, who receives it, how long it is kept and the choices you have.
        </p>
      </Section>

      <Section n={2} title="Summary">
        <List>
          <li>You can play without an account. Signing in with Google is optional.</li>
          <li>
            Online play uses a random player ID made by the game, not your phone number, email or advertising ID.
          </li>
          <li>If you sign in with Google, we keep only a scrambled (hashed) number for your Google account, never your name, email or photo.</li>
          <li>Purchases go through Google Play and RevenueCat. We never see your payment details.</li>
          <li>Diagnostics (Firebase Analytics and Crashlytics) are off until you say yes.</li>
          <li>Ads are shown by Google AdMob, which collects device identifiers and approximate location for ads.</li>
          <li>
            <B>Delete my data</B>{" "}in the game erases your data on the device and on our server. See{" "}
            <Link href="/apps/ludo-heist/delete-data" className={link}>
              how to delete your data
            </Link>
            .
          </li>
          <li>We do not sell personal data. The game never asks for your location, contacts, photos or microphone.</li>
        </List>
      </Section>

      <Section n={3} title="What stays on your device">
        <p>
          Your level, results, missions and settings, and a copy of your coins and items, are saved on your device.{" "}
          <B>Delete my data</B>{" "}erases them. If Android backup is switched on, your phone may also keep a copy in your
          own Google account backup so you get your progress back on a new phone. We cannot see that copy; you manage it
          in your Google account.
        </p>
      </Section>

      <Section n={4} title="When the game starts">
        <p>
          The game asks Google Firebase Remote Config for its current settings (for example whether an update is needed,
          or how often ads appear). Nothing about you is sent with that request: the game uses a fixed placeholder, not a
          device or installation ID. Like any internet service, Google sees your IP address.
        </p>
      </Section>

      <Section n={5} title="Online play">
        <p className="mb-3">When you play online, the game sends our server, run on Cloudflare:</p>
        <List>
          <li>a random player ID and a random secret made by the game, not linked to your phone number, email or advertising ID</li>
          <li>
            the name you type. Only people in your private room see it; in quick matches everyone gets a generated name
          </li>
          <li>your chosen hat and dice, and your moves</li>
        </List>
        <p className="mt-3">
          Our server keeps the player ID, a scrambled (hashed) form of the secret, your name, your chosen looks, your
          rating and number of ranked games, your coins and items (section 6), and the day you last played. While you are
          connected the server also sees your IP address, as every internet service does; our server does not store it,
          and we have switched off Cloudflare&apos;s request logs for the game server. In same Wi-Fi play, this
          information goes only to the phone that hosts the match.
        </p>
      </Section>

      <Section n={6} title="Coins, Google sign-in and purchases">
        <p className="mb-3">
          <B>Coins and items.</B>{" "}Our server keeps your coin balance, the items you own, whether you have Premium or
          Remove ads, and the day you last collected the daily gift, under your random player ID. When you play online
          or open the shop, the game sends the coins you earned and the items you bought since the last time.
        </p>
        <p className="mb-3">
          <B>Signing in with Google (optional).</B>{" "}When you sign in, Google gives the game a sign-in token, and our
          server checks it with Google and reads from it the number that identifies your Google account. We store only a
          scrambled (hashed) form of that number, so we can recognise you on a new phone. We do not store your name,
          email address or photo. Once you sign in, the server also keeps your level, results, missions and chosen looks
          so a new phone can continue where you left off.
        </p>
        <p>
          <B>Purchases.</B>{" "}Purchases are made through Google Play; we never see your card or payment details.
          RevenueCat checks the purchase for us and tells our server what was bought. RevenueCat and Google receive a
          separate random buyer ID, not your player ID, and the purchase receipt. See{" "}
          <Ext href="https://www.revenuecat.com/privacy">RevenueCat&apos;s privacy policy</Ext>.
        </p>
      </Section>

      <Section n={7} title="Diagnostics, only if you say yes">
        <p className="mb-3">
          The game asks once whether you want to help fix bugs. Diagnostics stay off until you agree, and you can switch
          them off at any time in <B>Settings → Share diagnostics</B>. On Android, Google Firebase Analytics and
          Firebase Crashlytics collect the following under a random number that Firebase makes for this installation.
          Your name and player ID are never sent.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-snl-border">
            <thead>
              <tr className="text-left text-snl-text">
                <th className="p-2 border-b border-snl-border">Event</th>
                <th className="p-2 border-b border-snl-border">Contents</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Start", "whether the last session crashed, game version, operating system, graphics memory"],
                ["Match finished or left", "mode, number of crews, rounds, how it ended, how long it took, whether you won"],
                ["Guided match", "finished or skipped, and at which step"],
                ["Shop", "which item was bought with coins"],
                ["Ads", "that an ad was shown or watched for coins"],
                ["Purchases", "which product was chosen, and whether the purchase worked"],
                ["Screens", "which screens of the game you open"],
                ["Crash or error", "what went wrong in the program, phone model, Android version, free memory"],
              ].map(([e, c]) => (
                <tr key={e}>
                  <td className="p-2 border-b border-snl-border text-snl-text align-top">{e}</td>
                  <td className="p-2 border-b border-snl-border">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3">
          Every event also carries the date and the frame rate. Firebase adds general information of its own: country
          and city worked out from your IP address, language, device model, and how long and how often you play. We use
          this to fix crashes and balance the game. Switching diagnostics off, or using Delete my data, stops collection,
          deletes reports not yet sent and resets the random number. On platforms other than Android, the same events
          are sent to our own server instead, without your player ID.
        </p>
      </Section>

      <Section n={8} title="News messages, only if you switch them on">
        <p>
          If you switch on <B>Settings → News and events</B>, the game asks for permission to show notifications and
          registers your device with Firebase Cloud Messaging for news, together with your language, so we can send
          messages about events. Switching it off ends the registration. You can also block notifications in your device
          settings.
        </p>
      </Section>

      <Section n={9} title="Advertising">
        <AdMobDisclosure
          formats="a banner in some menus (never during a match), occasional full-screen ads when a match is over, an optional bonus video you can skip with No thanks, and rewarded ads you choose to watch for coins. No ads are loaded before you finish your first match, and Remove ads or Premium turn off the banner, full-screen ads and bonus videos."
          settingsPath="Settings → What is stored? → Ad choices"
          rating="Teen (T)"
        />
        <p className="mt-3">We do not give AdMob your name, your player ID or your results.</p>
      </Section>

      <Section n={10} title="Device permissions">
        <List>
          <li>
            <B>Internet and network state</B>: for online play, ads, settings and purchases.
          </li>
          <li>
            <B>Vibration</B>: for game effects.
          </li>
          <li>
            <B>Notifications</B>: only if you switch on News and events.
          </li>
        </List>
        <p className="mt-3">The game does not use your location, contacts, camera, microphone, photos or files.</p>
      </Section>

      <Section n={11} title="Why we use data (legal bases)">
        <List>
          <li>
            <B>Running the game, online play, your coins and items, sign-in and purchases:</B>{" "}to perform our agreement
            with you, the Terms of Use.
          </li>
          <li>
            <B>Diagnostics, news messages, and ads in regions that require consent:</B>{" "}your consent, which you can
            withdraw at any time.
          </li>
          <li>
            <B>Ads elsewhere, security, fair play and fraud prevention:</B>{" "}our legitimate interest in keeping the
            game free, fair and working safely. You can object, and you can opt out of personalised ads in your device
            settings.
          </li>
          <li>
            <B>Purchase records:</B>{" "}our legal obligations on payments and tax.
          </li>
        </List>
      </Section>

      <Section n={12} title="Service providers">
        <p className="mb-3">We do not sell data. These providers process data for us, each under its own terms:</p>
        <List>
          <li>
            <B>Cloudflare, Inc.</B>: hosts the game server.{" "}
            <Ext href="https://www.cloudflare.com/privacypolicy/">Cloudflare privacy policy</Ext>.
          </li>
          <li>
            <B>Google</B>: Firebase (Remote Config, Analytics, Crashlytics, Cloud Messaging), Google sign-in, Google Play
            and AdMob, with AdMob&apos;s advertising partners receiving the data described in section 9.
          </li>
          <li>
            <B>RevenueCat, Inc.</B>: checks purchases.
          </li>
        </List>
        <div className="mt-3">
          <GoogleLinks />
        </div>
      </Section>

      <Section n={13} title="Children">
        <p className="mb-3">
          The game is made for players aged 13 and over and is not directed at children under 13. We do not knowingly
          collect personal data from children under 13. Kenyan law treats anyone under 18 as a child: if you are under
          18, please play, sign in and make purchases only with the knowledge of a parent or guardian.
        </p>
        <p>
          We limit ads to content rated for teens, and the name you type is shown only in private rooms. A parent or
          guardian can use Delete my data, turn off personalised ads or delete the device&apos;s advertising ID in the
          device settings, and control purchases through Google Play&apos;s purchase approval. If you believe a child
          under 13 is using the game, or you have any concern as a parent, email <Mail />{" "}and we will help.
        </p>
      </Section>

      <Section n={14} title="How long data is kept">
        <List>
          <li>On your device: until you use Delete my data, clear the game&apos;s data or uninstall it.</li>
          <li>
            On our server: until you use Delete my data, or erased automatically after a year without playing online.
          </li>
          <li>
            Diagnostics: Crashlytics reports are deleted after 90 days; Analytics events are kept for the retention
            period set in our Firebase project, at most 14 months. Diagnostics sent to our own server are kept only as
            the most recent batches and carry no player ID.
          </li>
          <li>
            Purchase receipts: kept by Google Play and RevenueCat as payment and tax law requires.
          </li>
          <li>Ad data: kept by Google according to its own policies.</li>
        </List>
      </Section>

      <Section n={15} title="Your rights">
        <YourRights
          handled={
            <>
              Most requests can be done in the game: <B>Settings → What is stored? → Delete my data</B>{" "}erases your
              data on the device and on our server, and Share diagnostics and News and events can be switched off at
              any time.
            </>
          }
        />
      </Section>

      <Section n={16} title="Deleting your data">
        <p>
          Use <B>Settings → What is stored? → Delete my data</B>, then tap again to confirm, while connected to the
          internet. If you no longer have the game or the phone, see{" "}
          <Link href="/apps/ludo-heist/delete-data" className={link}>
            how to delete your data
          </Link>
          .
        </p>
      </Section>

      <Section n={17} title="International transfers">
        <InternationalTransfers providers="Cloudflare, Google and RevenueCat" />
      </Section>

      <Section n={18} title="Security">
        <p>
          The game talks to our server over encrypted connections. Your secret is stored only in scrambled (hashed) form,
          as is your Google account number, and purchases are verified by RevenueCat and Google Play rather than trusted
          from the device. No system is perfectly secure.
        </p>
      </Section>

      <Section n={19} title="Changes to this policy">
        <p>
          If we change what the game collects, we will update this page and the date above before that version is
          released, and update the game&apos;s Data safety section on Google Play. See also the{" "}
          <Link href="/apps/ludo-heist/terms" className={link}>
            Terms of Use
          </Link>
          .
        </p>
      </Section>

      <ContactCard n={20} />
    </AppLegalShell>
  );
}
