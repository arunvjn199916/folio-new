import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getDictionary, getLocale } from "@/i18n/server";
import { localePath } from "@/i18n/config";
import { caseStudies, caseLabel } from "@/content/case-studies";
import { homeFeatured, isPublished } from "@/content/projects";
import { Media } from "@/components/ui/Placeholder";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Motion";

type Dict = Awaited<ReturnType<typeof getDictionary>>;
type Project = Dict["projects"][number];

/*
  Case-study card, shared by the home "Selected work" grid and /case-studies.
  Theme-aware (a card on the page, not a forced-dark slab): cover, provenance label
  (client work / AI layer is a concept / concept), product name, one-line headline,
  up to three facts and "Read case".
*/
export function CaseCard({ p, href, labels }: { p: Project; href: string; labels: Dict["ui"]["caseStudy"] & { read: string } }) {
  const study = caseStudies[p.slug];
  const name = study?.brand.name ?? p.title.split(" — ")[0];
  const rows = study ? study.meta.slice(0, 3) : [{ label: p.audience, value: [p.descriptor] }];
  return (
    <Link
      href={href}
      data-reveal
      className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-ink/10 bg-card p-3 shadow-[var(--card-shadow)] transition-[border-color,box-shadow] duration-300 hover:border-accent/50 hover:shadow-[var(--card-shadow-hover)] md:p-4"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-surface-3">
        <Media
          src={p.media}
          alt=""
          label={name}
          tint={p.tint}
          className="absolute inset-0 transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col px-2 pt-5 pb-2 md:px-3">
        <p className="font-mono text-[11px] tracking-[0.12em] text-ink-3 uppercase">{study ? caseLabel(study, labels) : p.audience}</p>
        <h3 className="mt-2 font-display text-[clamp(28px,2.6vw,40px)] leading-[0.95] font-[650] tracking-[-0.04em] text-ink uppercase">{name}</h3>
        <p className="mt-3 text-[15px] leading-[1.5] text-ink-2">{study?.hero.title ?? p.summary}</p>
        <dl className="mt-5 border-t border-ink/10">
          {rows.map((r) => (
            <div key={r.label} className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-2.5">
              <dt className="font-mono text-[11px] tracking-[0.12em] text-ink-3 uppercase">{r.label}</dt>
              <dd className="text-right text-[13px] font-semibold text-ink">{r.value.join(" · ")}</dd>
            </div>
          ))}
        </dl>
        <span className="mt-auto inline-flex items-center gap-2 self-start pt-5 text-[13px] font-bold tracking-[0.06em] text-ink uppercase transition-colors group-hover:text-accent">
          {labels.read} <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

/*
  Home "Selected work": the featured case studies (content/projects.ts → homeFeatured) as
  three cards, then one row into every case study. Replaces the old project index,
  case-study pair and archive on the home page (those live on /case-studies).
*/
export async function CaseStudies() {
  const { projects, ui } = await getDictionary();
  const locale = await getLocale();
  const t = ui.caseStudies;
  const picks = homeFeatured.map((slug) => projects.find((p) => p.slug === slug && isPublished(p))).filter((p): p is Project => !!p);
  return (
    <section id="work" className="px-4 py-16 md:px-12 md:py-20">
      <SectionHead eyebrow={t.eyebrow} title={t.title} sub={t.sub} />
      <Reveal className="mt-10 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-3 md:gap-5">
        {picks.map((p) => (
          <CaseCard key={p.slug} p={p} href={localePath(locale, p.href ?? `/work/${p.slug}`)} labels={{ ...ui.caseStudy, read: t.read }} />
        ))}
      </Reveal>
      <Link href={localePath(locale, "/case-studies")} className="group mt-8 flex items-center justify-between gap-6 border-y border-ink/10 py-5 md:mt-10">
        <span className="font-display text-[clamp(20px,2.2vw,32px)] leading-none font-[650] tracking-[-0.04em] text-ink uppercase transition-colors group-hover:text-accent">{t.viewAll}</span>
        <span className="grid size-12 shrink-0 place-items-center rounded-full border border-ink/20 text-ink transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
          <ArrowUpRight size={20} className="transition-transform group-hover:rotate-45" />
        </span>
      </Link>
    </section>
  );
}
