import { projectsData, servicesData, PLAY_DATA_CHECKED } from "@/data/projectsData";
import { insightsArticles } from "@/data/insightsData";
import { studioStats } from "@/data/stats";

// Plain-text summary for AI assistants (https://llmstxt.org). Built from the same
// data as the site, so it never drifts from what the pages say.
export const dynamic = "force-static";

const base = "https://shelnovalabs.com";

export function GET() {
  const { live, inProgress, onPlay, totalDownloadsLabel } = studioStats;

  const product = (p: (typeof projectsData)[number]) => {
    const facts = [
      p.storeName && p.storeName !== p.name ? `On Google Play as "${p.storeName}"` : null,
      p.downloads ? `${p.downloads} Google Play downloads` : null,
      p.platforms,
    ].filter(Boolean).join("; ");
    const links = [
      p.storeLinks?.playStore && `[Google Play](${p.storeLinks.playStore})`,
      p.storeLinks?.webDemo && `[Website](${p.storeLinks.webDemo})`,
      p.storeLinks?.github && `[GitHub](${p.storeLinks.github})`,
    ].filter(Boolean).join(" · ");
    return `- [${p.name}](${base}/projects/${p.id}): ${p.tagline} (${facts})${links ? ` ${links}` : ""}`;
  };

  const body = `# ShelNova Labs

> ShelNova Labs Ltd. is an independent product studio in Nairobi, Kenya, founded by Shelton Shamola in 2023. It designs, builds and publishes its own mobile apps and games (${onPlay.length} on Google Play, ${totalDownloadsLabel} downloads in total as of ${PLAY_DATA_CHECKED}) and builds websites, web applications, mobile apps and AI tools for businesses and organizations in Kenya and worldwide.

Contact: hello@shelnovalabs.com · WhatsApp +254 707 605 641 · ${base}/contact
No product currently shows a public star rating on Google Play; download figures are the public install brackets.

## Live products

${live.map(product).join("\n")}

## In progress

${inProgress.map(product).join("\n")}

## Services

${servicesData.map((s) => `- [${s.title}](${base}/services/${s.slug}): ${s.description}`).join("\n")}

## Writing

${insightsArticles.map((a) => `- [${a.title}](${base}/insights/${a.slug}): ${a.metaDescription}`).join("\n")}

## Optional

- [About the founder](${base}/shamolah)
- [About the studio](${base}/about)
- [Privacy and app policies](${base}/privacy)
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
