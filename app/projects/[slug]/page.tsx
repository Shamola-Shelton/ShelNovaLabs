import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Code2, Globe, Play } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import JsonLd from "@/components/JsonLd";
import { projectsData, servicesData, PLAY_DATA_CHECKED, type CaseStudy } from "@/data/projectsData";
import s from "../project.module.css";

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.id === slug);
  if (!project) return {};
  const url = `https://shelnovalabs.com/projects/${project.id}`;
  return {
    title: `${project.name} Case Study | ShelNova Labs`,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { title: `${project.name} | ShelNova Labs Case Study`, description: project.summary, url },
    // No images here: the twitter card falls back to this route's opengraph-image.
    twitter: { card: "summary_large_image", title: `${project.name} | ShelNova Labs`, description: project.tagline },
  };
}

function schemaCategory(p: CaseStudy) {
  if (p.category === "game") return "GameApplication";
  if (p.category === "open-source") return "DeveloperApplication";
  if (p.category === "saas" || p.id === "jobfind" || p.id === "ai-interview") return "BusinessApplication";
  if (p.id === "us-citizenship-test" || p.id === "biblewise" || p.id === "gist-and-gain") return "EducationalApplication";
  return "LifestyleApplication";
}

function kindChip(p: CaseStudy) {
  if (p.category === "game") return "snl-chip--game";
  if (p.category === "ai") return "snl-chip--ai";
  if (p.category === "mobile") return "snl-chip--app";
  return "snl-chip--web";
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.id === slug);
  if (!project) notFound();

  const url = `https://shelnovalabs.com/projects/${project.id}`;
  const relatedServices = servicesData.filter((svc) => svc.relatedProjectIds.includes(project.id));
  const more = projectsData
    .filter((p) => p.id !== project.id && p.status === "live" && (p.iconSrc || p.imageSrc))
    .sort((a, b) => Number(b.category === project.category) - Number(a.category === project.category))
    .slice(0, 3);
  const isMobile = project.mockupType !== "dashboard";
  const gallery = (project.galleryImages ?? []).filter((g) => g !== project.imageSrc);
  const hasPlayStat = project.metrics?.some((m) => m.label.toLowerCase().includes("google play"));

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://shelnovalabs.com" },
      { "@type": "ListItem", position: 2, name: "Projects", item: "https://shelnovalabs.com/projects" },
      { "@type": "ListItem", position: 3, name: project.name, item: url },
    ],
  };

  // Facts only: no aggregateRating until the store shows a public rating.
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": project.category === "web" || project.category === "saas" ? "WebApplication" : "SoftwareApplication",
    name: project.storeName ?? project.name,
    alternateName: project.storeName ? project.name : undefined,
    description: project.summary,
    applicationCategory: schemaCategory(project),
    operatingSystem: project.platforms,
    url,
    image: project.iconSrc ? `https://shelnovalabs.com${project.iconSrc}` : project.imageSrc ? `https://shelnovalabs.com${project.imageSrc}` : undefined,
    installUrl: project.storeLinks?.playStore,
    sameAs: [project.storeLinks?.playStore, project.storeLinks?.webDemo, project.storeLinks?.github].filter(Boolean),
    keywords: project.tags.join(", "),
    author: { "@type": "Organization", name: "ShelNova Labs", url: "https://shelnovalabs.com" },
    publisher: { "@type": "Organization", name: "ShelNova Labs", url: "https://shelnovalabs.com" },
  };

  return (
    <div className={s.page} style={{ ["--tint" as string]: project.accentColor }}>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={productJsonLd} />
      <Navbar />
      <main id="main">
        {/* ── Hero ─────────────────────────────────────────── */}
        <section className={s.hero}>
          <div className={s.heroCopy}>
            <nav aria-label="Breadcrumb" className={s.crumbs}>
              <Link href="/">Home</Link><span aria-hidden="true">/</span>
              <Link href="/projects">Work</Link><span aria-hidden="true">/</span>
              <span aria-current="page">{project.name}</span>
            </nav>

            <div className={s.titleRow}>
              {project.iconSrc && (
                <Image className={s.icon} src={project.iconSrc} alt={`${project.name} app icon`} width={72} height={72} priority />
              )}
              <div className={s.chips}>
                <span className={`snl-chip ${kindChip(project)}`}>{project.primaryBadge}</span>
                <span className={`snl-chip ${project.status === "live" ? "snl-chip--live" : "snl-chip--dev"}`}>
                  {project.status === "live" ? "● " : ""}{project.statusLabel}
                </span>
              </div>
            </div>

            <h1>{project.name}</h1>
            {project.storeName && project.storeName !== project.name && (
              <p className={s.storeName}>On Google Play as &ldquo;{project.storeName}&rdquo;</p>
            )}
            <p className={s.lede}>{project.tagline}</p>

            {project.storeLinks && (
              <div className={s.actions}>
                {project.storeLinks.playStore && (
                  <a className="snl-btn snl-btn--ink" href={project.storeLinks.playStore} target="_blank" rel="noopener noreferrer" data-track="play_store" data-track-label={project.id}>
                    <Play size={15} aria-hidden="true" /> Get it on Google Play
                  </a>
                )}
                {project.storeLinks.webDemo && (
                  <a className={`snl-btn ${project.storeLinks.playStore ? "snl-btn--line" : "snl-btn--ink"}`} href={project.storeLinks.webDemo} target="_blank" rel="noopener noreferrer" data-track="visit_site" data-track-label={project.id}>
                    <Globe size={15} aria-hidden="true" /> Visit site
                  </a>
                )}
                {project.storeLinks.github && (
                  <a className="snl-btn snl-btn--ink" href={project.storeLinks.github} target="_blank" rel="noopener noreferrer" data-track="github" data-track-label={project.id}>
                    <Code2 size={15} aria-hidden="true" /> View on GitHub
                  </a>
                )}
              </div>
            )}

            {project.legalLinks && project.legalLinks.length > 0 && (
              <nav aria-label={`${project.name} policies`} className={s.legal}>
                {project.legalLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
              </nav>
            )}
          </div>

          <div className={s.stage} aria-hidden="true">
            <div className={s.ring} />
            <div className={`${s.ring} ${s.ringTwo}`} />
            {project.imageSrc ? (
              isMobile ? (
                <div className={s.phone}><Image src={project.imageSrc} alt="" fill sizes="(max-width: 900px) 60vw, 280px" priority /></div>
              ) : (
                <div className={s.browser}>
                  <div className={s.browserBar}><i /><i /><i /></div>
                  <div className={s.browserBody}><Image src={project.imageSrc} alt="" fill sizes="(max-width: 900px) 90vw, 560px" priority /></div>
                </div>
              )
            ) : project.iconSrc ? (
              <Image className={s.bigIcon} src={project.iconSrc} alt="" width={220} height={220} priority />
            ) : (
              <span className={s.monogram}>{project.name.charAt(0)}</span>
            )}
          </div>
        </section>

        {/* ── Facts ────────────────────────────────────────── */}
        {project.metrics && project.metrics.length > 0 && (
          <section className={s.wrap} aria-label="Key facts">
            <dl className={s.facts}>
              {project.metrics.map((m) => (
                <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>
              ))}
            </dl>
            {hasPlayStat && (
              <p className={s.source}>Download figures are the public Google Play install brackets, as of {PLAY_DATA_CHECKED}.</p>
            )}
          </section>
        )}

        {/* ── Story ────────────────────────────────────────── */}
        <section className={s.wrap}>
          <p className={s.summary}>{project.summary}</p>
          <div className={s.story}>
            {[
              { label: "The challenge", text: project.challenge },
              { label: "Our approach", text: project.approach },
              { label: "The result", text: project.result },
            ].map((step, i) => (
              <article key={step.label}>
                <span>0{i + 1}</span>
                <h2>{step.label}</h2>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── Gallery ──────────────────────────────────────── */}
        {gallery.length > 0 && (
          <section className={s.wrap}>
            <h2 className={s.h2}>Inside the {isMobile ? "app" : "product"}</h2>
            <div className={isMobile ? s.galleryPhones : s.galleryWide}>
              {gallery.map((img, i) => (
                <figure key={img} className={isMobile ? s.galleryPhone : s.galleryShot}>
                  <Image src={img} alt={`${project.name} screenshot ${i + 1}`} fill sizes={isMobile ? "(max-width: 640px) 70vw, 260px" : "(max-width: 900px) 90vw, 560px"} />
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* ── Built with ───────────────────────────────────── */}
        <section className={s.wrap}>
          <div className={s.builtWith}>
            <h2 className={s.h2}>Built with</h2>
            <div className={s.tagList}>
              {project.tags.map((tag) => <span key={tag} className="snl-chip snl-chip--neutral">{tag}</span>)}
              <span className="snl-chip snl-chip--neutral">{project.platforms}</span>
            </div>
          </div>
        </section>

        {/* ── Related services ─────────────────────────────── */}
        {relatedServices.length > 0 && (
          <section className={s.wrap}>
            <h2 className={s.h2}>Need something like this?</h2>
            <div className={s.cards}>
              {relatedServices.map((service) => (
                <Link key={service.slug} href={`/services/${service.slug}`} className={s.card}>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span>Learn more <ArrowRight size={15} aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ── More work ────────────────────────────────────── */}
        <section className={s.wrap}>
          <div className={s.moreHead}>
            <h2 className={s.h2}>More from the studio</h2>
            <Link href="/projects" className="snl-btn snl-btn--line snl-btn--sm">All work <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className={s.cards}>
            {more.map((p) => (
              <Link key={p.id} href={`/projects/${p.id}`} className={s.card}>
                <Image className={s.moreIcon} src={(p.iconSrc ?? p.imageSrc)!} alt="" width={48} height={48} />
                <h3>{p.name}</h3>
                <p>{p.tagline}</p>
                <span>View case study <ArrowUpRight size={15} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <ContactCTA />
      <Footer />
    </div>
  );
}
