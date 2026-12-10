import Image from "next/image";
import Link from "next/link";
import { projectsData, servicesData } from "@/data/projectsData";

const liveProducts = projectsData.filter((p) => p.status === "live").slice(0, 6);

const studioLinks = [
  { label: "Work", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Writing", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Founder", href: "/shamolah" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  { label: "X / Twitter", href: "https://x.com/_shamolah_" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shelton-shamola-b83bb4184/" },
  { label: "GitHub", href: "https://github.com/Shamola-Shelton" },
  { label: "WhatsApp", href: "https://wa.me/254707605641" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="snl-footer">
      <div className="snl-footer__inner">
        <div className="snl-footer__grid">
          <div>
            <Link href="/" className="snl-footer__brand" aria-label="ShelNova Labs, home">
              <Image src="/images/logo.png" alt="" width={30} height={26} />
              <strong>ShelNova Labs</strong>
            </Link>
            <p className="snl-footer__about">
              An independent product studio in Nairobi, Kenya. We ship our own apps and games, and build web, mobile and AI products for others.
            </p>
            <p style={{ marginTop: 14 }}>
              <a href="mailto:hello@shelnovalabs.com" style={{ color: "var(--color-snl-text)", fontWeight: 500 }}>hello@shelnovalabs.com</a>
            </p>
          </div>

          <nav aria-label="Products">
            <h2>Products</h2>
            <ul>
              {liveProducts.map((p) => (
                <li key={p.id}><Link href={`/projects/${p.id}`}>{p.name}</Link></li>
              ))}
              <li><Link href="/projects">All products</Link></li>
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2>Services</h2>
            <ul>
              {servicesData.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Studio">
            <h2>Studio</h2>
            <ul>
              {studioLinks.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
            </ul>
          </nav>

          <nav aria-label="Social">
            <h2>Social</h2>
            <ul>
              {socialLinks.map((l) => (
                <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a></li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="snl-footer__bottom">
          <span>© {currentYear} ShelNova Labs Ltd. · Made in Nairobi ✦</span>
          <nav aria-label="Legal pages">
            <Link href="/privacy">Privacy &amp; app policies</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
