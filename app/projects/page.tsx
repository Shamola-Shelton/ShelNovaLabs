import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import JsonLd from "@/components/JsonLd";
import { projectsData, type CaseStudy } from "@/data/projectsData";
import { studioStats } from "@/data/stats";
import s from "./project.module.css";

export const metadata: Metadata = {
  title: "Our Work & Case Studies | ShelNova Labs",
  description:
    "Apps, games, web platforms and AI tools designed, built and published by ShelNova Labs in Nairobi, Kenya, with case studies for each.",
  alternates: { canonical: "https://shelnovalabs.com/projects" },
  openGraph: {
    title: "Our Work & Case Studies | ShelNova Labs",
    description: "Apps, games, web platforms and AI tools built by ShelNova Labs.",
    url: "https://shelnovalabs.com/projects",
  },
};

function chipClass(p: CaseStudy) {
  if (p.category === "game") return "snl-chip--game";
  if (p.category === "ai") return "snl-chip--ai";
  if (p.category === "mobile") return "snl-chip--app";
  return "snl-chip--web";
}

function Tile({ p }: { p: CaseStudy }) {
  const wide = p.mockupType === "dashboard";
  return (
    <Link href={`/projects/${p.id}`} className={s.tile} style={{ ["--tint" as string]: p.accentColor }}>
      <div className={s.tileArt} style={!p.imageSrc ? { placeItems: "center" } : undefined}>
        {p.imageSrc ? (
          wide
            ? <div className={s.tileWide}><Image src={p.imageSrc} alt="" fill sizes="(max-width: 640px) 90vw, 360px" /></div>
            : <div className={s.tilePhone}><Image src={p.imageSrc} alt="" fill sizes="150px" /></div>
        ) : p.iconSrc ? (
          <Image className={s.tileIcon} src={p.iconSrc} alt="" width={112} height={112} />
        ) : (
          <span className={s.tileMono}>{p.name.charAt(0)}</span>
        )}
      </div>
      <div className={s.tileBody}>
        <div className={s.tileTop}>
          {p.iconSrc && p.imageSrc && <Image src={p.iconSrc} alt="" width={40} height={40} />}
          <h2>{p.name}</h2>
        </div>
        <p>{p.tagline}</p>
        <div className={s.tileMeta}>
          <span className={`snl-chip ${chipClass(p)}`}>{p.primaryBadge}</span>
          {p.downloads && p.downloads !== "1+" && <span className="snl-chip snl-chip--neutral">↓ {p.downloads}</span>}
          {p.status !== "live" && <span className="snl-chip snl-chip--dev">In progress</span>}
        </div>
      </div>
    </Link>
  );
}

export default function ProjectsPage() {
  const { live, onPlay, inProgress, totalDownloadsLabel, checked } = studioStats;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: projectsData.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `https://shelnovalabs.com/projects/${p.id}`,
      name: p.name,
    })),
  };

  return (
    <div className={s.page}>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main id="main">
        <header className={s.indexHead}>
          <div>
            <span className={s.eyebrow}>✦ Our work</span>
            <h1>Things we&apos;ve built <span>and shipped.</span></h1>
          </div>
          <div>
            <p>Our own apps and games, published and run by us, alongside the platforms and tools we&apos;re building next.</p>
            <div className={s.statRow}>
              <div>{live.length}<small>products live</small></div>
              <div>{onPlay.length}<small>on Google Play</small></div>
              <div>{totalDownloadsLabel}<small>downloads · {checked}</small></div>
            </div>
          </div>
        </header>

        <section className={s.wrap} aria-labelledby="live-title">
          <h2 id="live-title" className={`${s.h2} ${s.groupTitle}`}>Live now <small>{live.length}</small></h2>
          <div className={s.grid}>{live.map((p) => <Tile key={p.id} p={p} />)}</div>
        </section>

        {inProgress.length > 0 && (
          <section className={s.wrap} aria-labelledby="next-title" style={{ paddingBottom: 24 }}>
            <h2 id="next-title" className={`${s.h2} ${s.groupTitle}`}>In progress <small>{inProgress.length}</small></h2>
            <div className={s.grid}>{inProgress.map((p) => <Tile key={p.id} p={p} />)}</div>
          </section>
        )}
      </main>
      <ContactCTA />
      <Footer />
    </div>
  );
}
