"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navItems = [
  { label: "Work", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Writing", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Founder", href: "/shamolah" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="snl-nav" data-scrolled={scrolled || menuOpen}>
      <div className="snl-nav__inner">
        <Link href="/" className="snl-nav__brand" aria-label="ShelNova Labs, home">
          {/* Primary lockup (cobalt icon, Midnight wordmark). Kept at 160 px+ wide per the brand kit. */}
          <Image src="/brand/shelnova-labs-primary.svg" alt="ShelNova Labs" width={174} height={29} priority />
        </Link>

        <nav aria-label="Main navigation" className="snl-nav__links">
          {navItems.map(({ label, href }) => (
            <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="snl-nav__actions">
          <Link href="/contact" className="snl-nav__ghost">Contact</Link>
          <Link href="/contact" className="snl-btn snl-btn--ink snl-btn--sm">
            Start a project <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="snl-mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="snl-nav__toggle"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <nav id="snl-mobile-menu" aria-label="Mobile navigation" className="snl-nav__mobile">
          <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
          {navItems.map(({ label, href }) => (
            <Link key={href} href={href} onClick={() => setMenuOpen(false)} aria-current={isActive(href) ? "page" : undefined}>
              {label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setMenuOpen(false)} className="snl-btn snl-btn--ink">
            Start a project <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </nav>
      )}
    </header>
  );
}
