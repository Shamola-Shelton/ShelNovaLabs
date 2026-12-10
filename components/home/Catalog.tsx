"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/data/projectsData";
import { bracketToNumber } from "@/data/downloads";
import s from "@/app/studio.module.css";

type Filter = "all" | "game" | "app" | "ai" | "web";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "game", label: "Games" },
  { id: "app", label: "Apps" },
  { id: "ai", label: "AI" },
  { id: "web", label: "Web & SaaS" },
];

function kind(p: CaseStudy): Exclude<Filter, "all"> {
  if (p.category === "game") return "game";
  if (p.category === "ai") return "ai";
  if (p.category === "mobile") return "app";
  return "web";
}

const kindLabel = { game: "Game", app: "App", ai: "AI", web: "Web" } as const;

export default function Catalog({ projects }: { projects: CaseStudy[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? projects : projects.filter((p) => kind(p) === filter);

  return (
    <>
      <div className={s.tabs} role="group" aria-label="Filter products">
        {filters.map((f) => {
          const count = f.id === "all" ? projects.length : projects.filter((p) => kind(p) === f.id).length;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={s.tab}
            >
              {f.label} <span>{count}</span>
            </button>
          );
        })}
      </div>

      <ol className={s.catalog} aria-live="polite">
        {shown.map((p, i) => {
          const k = kind(p);
          return (
            <li key={p.id} className={s.row}>
              <span className={s.rank}>{String(i + 1).padStart(2, "0")}</span>
              <Link href={`/projects/${p.id}`} className={s.thumb} style={{ ["--tint" as string]: p.accentColor }} tabIndex={-1} aria-hidden="true">
                {p.iconSrc
                  ? <Image src={p.iconSrc} alt="" fill sizes="56px" />
                  : p.imageSrc
                    ? <Image src={p.imageSrc} alt="" fill sizes="56px" />
                    : <span>{p.name.charAt(0)}</span>}
              </Link>
              <div className={s.rowBody}>
                <h3><Link href={`/projects/${p.id}`}>{p.name}</Link></h3>
                <p>{p.tagline}</p>
                <div className={s.rowMeta}>
                  <span className={`snl-chip snl-chip--${k}`}>{kindLabel[k]}</span>
                  <span className={`snl-chip ${p.status === "live" ? "snl-chip--live" : "snl-chip--dev"}`}>
                    {p.status === "live" ? "● Live" : "In progress"}
                  </span>
                  {p.platforms && p.platforms !== "Web" && <span className="snl-chip snl-chip--neutral">{p.platforms}</span>}
                  {p.downloads && bracketToNumber(p.downloads) >= 10 && (
                    <span className="snl-chip snl-chip--neutral" title="Google Play downloads">↓ {p.downloads}</span>
                  )}
                  {p.storeLinks?.playStore && (
                    <a className={s.storeLink} href={p.storeLinks.playStore} target="_blank" rel="noopener noreferrer">
                      Google Play <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                  {p.storeLinks?.webDemo && (
                    <a className={s.storeLink} href={p.storeLinks.webDemo} target="_blank" rel="noopener noreferrer">
                      Visit site <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                  {p.storeLinks?.github && (
                    <a className={s.storeLink} href={p.storeLinks.github} target="_blank" rel="noopener noreferrer">
                      GitHub <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
                {p.legalLinks && p.legalLinks.length > 0 && (
                  <div className={s.legal}>
                    {p.legalLinks.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
                  </div>
                )}
              </div>
              <Link href={`/projects/${p.id}`} className={s.rowGo} aria-label={`${p.name} case study`}>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}
