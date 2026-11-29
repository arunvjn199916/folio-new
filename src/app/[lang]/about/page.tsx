import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getDictionary, getLocale } from "@/i18n/server";
import { localePath } from "@/i18n/config";
import { img } from "@/content/images";
import { BlurHeading, Reveal } from "@/components/ui/Motion";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { Contact } from "@/components/sections/Contact";

export async function generateMetadata(): Promise<Metadata> {
  const { aboutPage, profile } = await getDictionary();
  return {
    title: `${aboutPage.title} — ${profile.role}`,
    description: aboutPage.line,
  };
}

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="eyebrow flex items-center gap-2">
    <span className="size-1.5 rounded-full bg-accent" />
    {children}
  </p>
);

/*
  Round 7 About page — four parts, nothing the home page already says at length:
  1. intro + story (photo card, name, one line, two short paragraphs, actions)
  2. how I work (four steps in one row)
  3. education and toolbox (side by side)
  4. contact
  Removed: the repeated company cards, "design DNA", "Chennai. For now.", "Enough about me"
  and the second set of hire rows.
*/
export default async function AboutPage() {
  const { aboutPage: t, profile, toolGroups, process, processNotes, education, ui } = await getDictionary();
  const locale = await getLocale();
  const home = localePath(locale);
  const portrait = img("about-portrait.webp");

  return (
    <>
      {/* 1 — intro + story */}
      <section className="px-4 pt-28 pb-16 md:px-12 md:pt-36 md:pb-24">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:gap-16">
          <div>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <BlurHeading as="h1" className="display-l mt-5 max-w-[12ch] text-ink">
              {t.title}
            </BlurHeading>
            <p className="mt-6 max-w-[580px] text-[18px] leading-[1.55] font-semibold text-ink md:text-[21px]">{t.line}</p>
            <Reveal className="mt-6 max-w-[580px] space-y-4 text-[16px] leading-[1.65] text-ink-2 md:text-[17px]">
              {t.statement.body.map((p) => (
                <p key={p} data-reveal>
                  {p}
                </p>
              ))}
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`${home}#work`} className="btn-accent">
                {t.seeWork} <ArrowRight size={18} strokeWidth={2.4} />
              </Link>
              <a href={profile.links.resume} target="_blank" rel="noopener" className="btn-outline">
                {ui.nav.resume} <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
          {portrait && (
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-ink/10 shadow-[var(--card-shadow)] max-md:mx-auto max-md:w-full max-md:max-w-[420px]">
              <Image src={portrait} alt={profile.name} fill priority sizes="(max-width: 768px) 100vw, 36vw" className="object-cover object-[70%_30%]" />
            </div>
          )}
        </div>
      </section>

      {/* 2 — how I work */}
      <section className="border-t border-ink/10 px-4 py-16 md:px-12 md:py-24">
        <Eyebrow>{ui.processCard.title}</Eyebrow>
        <h2 className="display-m mt-4 max-w-[16ch] text-ink">{ui.processCard.heading}</h2>
        <p className="mt-4 max-w-[560px] text-[16px] leading-[1.55] text-ink-2">{ui.processCard.line}</p>
        <Reveal className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, i) => (
            <div key={step} data-reveal className="rounded-[22px] border border-ink/10 bg-card p-5 shadow-[var(--card-shadow)]">
              <span className="font-mono text-[12px] text-ink-3">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-[19px] leading-tight font-bold tracking-[-0.02em] text-ink">{step}</h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-ink-2">{processNotes[i]}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* 3 — education and toolbox */}
      <section className="grid grid-cols-1 gap-12 border-t border-ink/10 px-4 py-16 md:grid-cols-2 md:gap-16 md:px-12 md:py-24">
        <div>
          <Eyebrow>{ui.educationCard.title}</Eyebrow>
          <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
            {education.map((e) => (
              <li key={e.title} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span>
                  <span className="block text-[16px] font-bold text-ink">{e.title}</span>
                  <span className="block text-[14px] text-ink-2">{e.place}</span>
                </span>
                <span className="shrink-0 font-mono text-[12px] text-ink-3">{e.years}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Eyebrow>{t.toolbox.eyebrow}</Eyebrow>
          <div className="mt-6 space-y-6">
            {toolGroups.map((g) => (
              <div key={g.label}>
                <p className="font-mono text-[11px] tracking-[0.12em] text-ink-3 uppercase">{g.label}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {g.tools.map((tool) => (
                    <li key={tool.slug} title={tool.note} className="flex items-center gap-2 rounded-full border border-ink/10 bg-card py-1.5 pr-3.5 pl-1.5 text-[14px] font-semibold text-ink">
                      <span className="grid size-7 place-items-center rounded-full bg-white">
                        <ToolIcon slug={tool.slug} size={15} />
                      </span>
                      {tool.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
}
