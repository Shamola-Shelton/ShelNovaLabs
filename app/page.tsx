import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Compass, Cpu, Globe, Hammer, Layers, Layout, Mail,
  MessageCircle, PenTool, Rocket, ShieldCheck, Smartphone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Catalog from "@/components/home/Catalog";
import { projectsData, servicesData } from "@/data/projectsData";
import { insightsArticles } from "@/data/insightsData";
import { currentFocus } from "@/data/homeContent";
import { studioStats } from "@/data/stats";
import s from "./studio.module.css";

const title = "ShelNova Labs | Apps, Games & Web Products from Nairobi, Kenya";
const description =
  "ShelNova Labs is a product studio in Nairobi, Kenya building mobile apps, games, websites and AI tools — including Sancta, BibleWise, Kadi Classic and PupGrid.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "https://shelnovalabs.com", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

/* Every number on this page is counted from data/projectsData.ts (real Google Play figures). */
const { live, onPlay, inProgress, totalDownloadsLabel, mostDownloaded, checked } = studioStats;
const byId = (id: string) => projectsData.find((p) => p.id === id)!;
const heroPhones = [byId("pupgrid"), byId("kadi-party"), byId("wordnova")];
const featured = ["kadi-party", "pupgrid", "biblewise", "wordnova"].map(byId);
const proofThumbs = onPlay.filter((p) => p.iconSrc).slice(0, 6);
const latestWriting = [...insightsArticles].sort((a, b) => b.publishedDate.localeCompare(a.publishedDate)).slice(0, 3);

const serviceIcons: Record<string, typeof Layers> = { Layers, Globe, Smartphone, Cpu, Layout, ShieldCheck };

const stack = [
  "flutter", "dart", "nextjs", "react", "typescript", "kotlin", "firebase", "supabase",
  "nodejs", "python", "postgresql", "googlecloud", "vercel", "figma", "docker", "tailwindcss",
];

const steps = [
  { icon: Compass, title: "Discover", text: "We start with the people who will use it: their goals, your constraints and what success looks like." },
  { icon: PenTool, title: "Design", text: "Flows and interfaces in Figma, shaped early with real feedback so we build the right thing." },
  { icon: Hammer, title: "Build", text: "Production code in Flutter, Next.js and TypeScript, delivered in small milestones you can see and use." },
  { icon: Rocket, title: "Launch & grow", text: "Store listings, analytics and steady improvements after launch, the same way we run our own apps." },
];

const faqs = [
  {
    q: "What does ShelNova Labs do?",
    a: "We are an independent product studio in Nairobi, Kenya. We design, build and publish our own apps and games, and we build websites, web applications, mobile apps and AI tools for businesses and organizations.",
  },
  {
    q: "Do you build products for clients, or only your own?",
    a: "Both. Our own products on Google Play are how we prove our craft. The same team, process and standards go into the work we do for clients.",
  },
  {
    q: "Do you work with clients outside Kenya?",
    a: "Yes. We are based in Nairobi and work remotely with teams in Kenya and around the world.",
  },
  {
    q: "How much does a website or app cost?",
    a: "It depends on scope, platforms and integrations. We wrote detailed guides on website and mobile app costs in Kenya, and we are happy to give you a tailored estimate once we understand your project.",
    links: [
      { label: "Website costs", href: "/insights/website-development-cost-kenya" },
      { label: "Mobile app costs", href: "/insights/mobile-app-development-cost-kenya" },
    ],
  },
  {
    q: "Which technologies do you use?",
    a: "Mostly Flutter and Kotlin for mobile; Next.js, React and TypeScript for the web; Firebase, Supabase and PostgreSQL for data; and modern LLM tooling for AI features.",
  },
  {
    q: "How do we get started?",
    a: "Send us a message through the contact page, email hello@shelnovalabs.com, or chat with us on WhatsApp. Tell us what you are building and we will take it from there.",
  },
];

function SectionHead({ eyebrow, title, children, action }: { eyebrow: string; title: React.ReactNode; children?: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className={s.head}>
      <div>
        <span className={s.eyebrow}>✦ {eyebrow}</span>
        <h2>{title}</h2>
        {children && <p>{children}</p>}
      </div>
      {action}
    </div>
  );
}

export default function Home() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className={s.page}>
      <JsonLd data={faqJsonLd} />
      <Navbar />
      <main id="main">
        {/* ── Hero ───────────────────────────────────────────── */}
        <section className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroCopy}>
            <Link href={currentFocus.href} className={s.announce}>
              <span className={s.pulse} aria-hidden="true" />
              Now building <strong>{currentFocus.title}</strong>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>

            <h1 id="hero-title">
              Apps, games &amp; AI products, <span className={s.mark}>made in Nairobi.</span>
            </h1>

            <p className={s.lede}>
              ShelNova Labs is an independent product studio. We ship our own apps and games to Google Play,
              and build websites, web apps and mobile apps for teams who want the same care.
            </p>

            <div className={s.ctas}>
              <Link href="/contact" className="snl-btn snl-btn--ink">
                <Mail size={16} aria-hidden="true" /> Start a project
              </Link>
              <a href="#products" className="snl-btn snl-btn--line">
                Explore our products <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className={s.proof}>
              <div className={s.stackThumbs} aria-hidden="true">
                {proofThumbs.map((p) => (
                  <span key={p.id}><Image src={p.iconSrc!} alt="" width={38} height={38} /></span>
                ))}
              </div>
              <p>
                <strong>{onPlay.length} apps on Google Play</strong> · {totalDownloadsLabel} downloads
                <br /><span>Designed, built and run by us · Play figures as of {checked}</span>
              </p>
            </div>
          </div>

          <div className={s.heroArt} aria-hidden="true">
            <div className={s.orbit} />
            <div className={`${s.orbit} ${s.orbitTwo}`} />
            {heroPhones.map((p, i) => (
              <div key={p.id} className={`${s.phone} ${s[`phone${i}`]}`}>
                <Image src={p.imageSrc!} alt="" fill sizes="(max-width: 900px) 40vw, 240px" priority={i === 1} />
              </div>
            ))}
            <div className={`${s.float} ${s.floatA}`}>
              <span className={s.floatIcon}>▶</span>
              <div><strong>Live on Google Play</strong><small>{onPlay.length} apps &amp; games</small></div>
            </div>
            <div className={`${s.float} ${s.floatB}`}>
              <Image className={s.floatApp} src={mostDownloaded.iconSrc!} alt="" width={34} height={34} />
              <div><strong>{mostDownloaded.downloads} downloads</strong><small>{mostDownloaded.storeName ?? mostDownloaded.name}</small></div>
            </div>
          </div>
        </section>

        {/* ── Tech marquee ─────────────────────────────────────── */}
        <section className={s.marquee} aria-label="Technologies we build with">
          <p>Built with a modern, battle-tested stack</p>
          <div className={s.marqueeTrack}>
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1}>
                {stack.map((name) => (
                  <li key={name}>
                    <Image src={`/images/skills/${name}.svg`} alt={copy === 0 ? name : ""} width={28} height={28} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </section>

        {/* ── Featured work ───────────────────────────────────── */}
        <section className={s.section} id="work">
          <SectionHead
            eyebrow="Selected work"
            title={<>Products we designed, built <span>and shipped.</span></>}
            action={<Link href="/projects" className="snl-btn snl-btn--line snl-btn--sm">All case studies <ArrowRight size={15} aria-hidden="true" /></Link>}
          />
          <div className={s.bento}>
            {featured.map((p, i) => (
              <Link key={p.id} href={`/projects/${p.id}`} className={`${s.card} ${i === 0 || i === 3 ? s.cardWide : ""}`} style={{ ["--tint" as string]: p.accentColor }}>
                <div className={s.cardText}>
                  <div className={s.cardChips}>
                    <span className={`snl-chip ${p.category === "game" ? "snl-chip--game" : p.category === "ai" ? "snl-chip--ai" : "snl-chip--app"}`}>{p.primaryBadge}</span>
                    <span className="snl-chip snl-chip--live">● {p.statusLabel}</span>
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.tagline}</p>
                  <span className={s.cardLink}>View case study <ArrowUpRight size={15} aria-hidden="true" /></span>
                </div>
                <div className={s.cardShot}>
                  <Image src={p.imageSrc!} alt={`${p.name} app screen`} fill sizes="(max-width: 900px) 70vw, 300px" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Catalog ─────────────────────────────────────────── */}
        <section className={s.section} id="products">
          <SectionHead
            eyebrow="The catalog"
            title={<>Everything we&apos;ve made, <span>in one place.</span></>}
            action={<Link href="/privacy" className="snl-btn snl-btn--line snl-btn--sm">App policies <ArrowRight size={15} aria-hidden="true" /></Link>}
          >
            {live.length} live, {inProgress.length} in progress. Store links and policies for every app are right here.
          </SectionHead>
          <Catalog projects={projectsData} />
        </section>

        {/* ── Services ────────────────────────────────────────── */}
        <section className={`${s.section} ${s.band}`} id="services">
          <SectionHead
            eyebrow="What we build for you"
            title={<>The team behind our apps, <span>available for yours.</span></>}
            action={<Link href="/services" className="snl-btn snl-btn--line snl-btn--sm">All services <ArrowRight size={15} aria-hidden="true" /></Link>}
          />
          <div className={s.services}>
            {servicesData.map((svc) => {
              const Icon = serviceIcons[svc.icon] ?? Layers;
              return (
                <Link key={svc.slug} href={`/services/${svc.slug}`} className={s.service}>
                  <span className={s.serviceIcon}><Icon size={20} aria-hidden="true" /></span>
                  <h3>{svc.title}</h3>
                  <p>{svc.description}</p>
                  <span className={s.cardLink}>Learn more <ArrowRight size={15} aria-hidden="true" /></span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ── Process ─────────────────────────────────────────── */}
        <section className={s.section}>
          <SectionHead eyebrow="How we work" title={<>From first idea <span>to the app store.</span></>} />
          <ol className={s.steps}>
            {steps.map((step, i) => (
              <li key={step.title}>
                <span className={s.stepNum}>0{i + 1}</span>
                <step.icon size={22} aria-hidden="true" />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Founder ─────────────────────────────────────────── */}
        <section className={s.section}>
          <div className={s.founder}>
            <div className={s.founderPhoto}>
              <Image src="/images/shelton-sketch.jpg" alt="Sketch portrait of Shelton Shamola" fill sizes="(max-width: 900px) 60vw, 320px" />
            </div>
            <div>
              <span className={s.eyebrow}>✦ The person behind the studio</span>
              <blockquote>
                &ldquo;I turn ideas into web, mobile, and AI products that help people learn, connect, and get things done.&rdquo;
              </blockquote>
              <p className={s.founderName}><strong>Shelton Shamola</strong> · Founder, ShelNova Labs</p>
              <p className={s.founderBio}>
                ShelNova Labs started in Nairobi to turn ideas into useful products, from a familiar Kenyan card game
                to tools for studying Scripture. Shelton still leads every build, close to the code and the details.
              </p>
              <div className={s.ctas}>
                <Link href="/shamolah" className="snl-btn snl-btn--line">Meet Shelton <ArrowUpRight size={15} aria-hidden="true" /></Link>
                <Link href="/about" className="snl-btn snl-btn--line">About the studio</Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── Writing ─────────────────────────────────────────── */}
        <section className={s.section}>
          <SectionHead
            eyebrow="Writing"
            title={<>Straight answers <span>for people building software.</span></>}
            action={<Link href="/insights" className="snl-btn snl-btn--line snl-btn--sm">All articles <ArrowRight size={15} aria-hidden="true" /></Link>}
          />
          <div className={s.posts}>
            {latestWriting.map((a) => (
              <Link key={a.slug} href={`/insights/${a.slug}`} className={s.post}>
                <span className="snl-chip snl-chip--neutral">{a.category}</span>
                <h3>{a.title}</h3>
                <p>{a.lead}</p>
                <small>{a.displayDate} · {a.readTime}</small>
              </Link>
            ))}
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────────────────── */}
        <section className={s.section} id="faq">
          <div className={s.faqWrap}>
            <SectionHead eyebrow="FAQ" title={<>Questions, <span>answered.</span></>}>
              Can&apos;t find what you need? <Link href="/contact">Ask us directly</Link>.
            </SectionHead>
            <div className={s.faq}>
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <div>
                    <p>{f.a}</p>
                    {f.links && (
                      <p className={s.faqLinks}>
                        {f.links.map((l) => <Link key={l.href} href={l.href}>{l.label} →</Link>)}
                      </p>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ─────────────────────────────────────────────── */}
        <section className={s.section} aria-labelledby="cta-title">
          <div className="snl-cta">
            <h2 id="cta-title">Have an idea? Let&apos;s ship it.</h2>
            <p>Tell us what you&apos;re building. We&apos;ll bring the same care we put into our own products.</p>
            <div className={s.ctas}>
              <Link href="/contact" className="snl-btn snl-btn--light"><Mail size={16} aria-hidden="true" /> Start a project</Link>
              <a href="https://wa.me/254707605641" target="_blank" rel="noopener noreferrer" className="snl-btn snl-btn--glass">
                <MessageCircle size={16} aria-hidden="true" /> Chat on WhatsApp
              </a>
            </div>
            <div className="snl-cta__meta">
              <a href="mailto:hello@shelnovalabs.com">hello@shelnovalabs.com</a>
              <span>Nairobi, Kenya</span>
              <span>Working with teams worldwide</span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
