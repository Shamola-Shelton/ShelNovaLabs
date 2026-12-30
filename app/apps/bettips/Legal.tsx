import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { AppLegalShell } from "@/components/legal/AppLegal";

const pages = {
  "": "Bet Tips",
  privacy: "Privacy Policy",
  terms: "Terms of Use",
  trade: "Trader Information and Trademarks",
  "delete-data": "Delete Your Data",
};

type Page = keyof typeof pages;
const path = (page: Page) => page ? `/apps/bettips/${page}` : "/apps/bettips";

export function pageMetadata(page: Page, description: string): Metadata {
  return {
    title: `${page ? pages[page] + " — " : ""}Bet Tips | ShelNova Labs`,
    description,
    alternates: { canonical: path(page) },
  };
}

export function BetTipsPage({ page, children }: { page: Page; children: ReactNode }) {
  const other = page === "privacy" ? "terms" : "privacy";
  return (
    <AppLegalShell app="Bet Tips" title={pages[page]} updated="30 December 2026"
      otherHref={path(other)} otherLabel={pages[other]}>
      <nav aria-label="Bet Tips" className="flex flex-wrap gap-x-6 gap-y-3 text-snl-accent">
        {(Object.keys(pages) as Page[]).filter(key => key !== page).map(key => (
          <Link className="hover:underline" key={key} href={path(key)}>{pages[key]}</Link>
        ))}
      </nav>
      {children}
    </AppLegalShell>
  );
}
