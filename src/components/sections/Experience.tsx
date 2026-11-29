import { getDictionary } from "@/i18n/server";
import { RichText } from "@/components/ui/Text";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Motion";

/** Bullets shown per role on the home page (the résumé and /about carry the rest). */
const BULLETS_PER_ROLE = 3;

/*
  Round 7 experience: a compact list instead of the scroll-driven road — one row per role
  (dates · role and company · key points), newest first. Same layout on every screen,
  follows the theme, no sticky stage.
*/
export async function Experience() {
  const { roles, experienceIntro, ui } = await getDictionary();
  const t = ui.experience;
  return (
    <section id="experience" className="px-4 py-16 md:px-12 md:py-20">
      <SectionHead eyebrow={experienceIntro.eyebrow} title={experienceIntro.title} sub={experienceIntro.sub} />
      <Reveal className="mt-10 md:mt-14">
        <ol className="border-t border-ink/10">
          {roles.map((r) => (
            <li key={r.company} data-reveal className="grid grid-cols-1 gap-x-10 gap-y-3 border-b border-ink/10 py-7 md:grid-cols-[180px_minmax(0,0.9fr)_minmax(0,1.3fr)] md:py-9">
              <p className="font-mono text-[12px] tracking-[0.1em] text-ink-3 uppercase md:pt-1.5">
                {r.from} – {r.to}
                {r.current && (
                  <span className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2 py-0.5 text-accent">
                    <span className="size-1.5 rounded-full bg-accent" /> {t.current}
                  </span>
                )}
              </p>
              <div>
                <h3 className="text-[clamp(20px,1.7vw,26px)] leading-tight font-bold tracking-[-0.02em] text-ink">{r.role}</h3>
                <p className="mt-1 text-[15px] text-ink-2">
                  {r.company} <span className="text-ink-3">· {r.location}</span>
                </p>
              </div>
              <ul className="space-y-2 text-[15px] leading-[1.55] text-ink-2">
                {r.bullets.slice(0, BULLETS_PER_ROLE).map((b, i) => (
                  <li key={i} className="relative pl-4 before:absolute before:top-[0.7em] before:left-0 before:size-1 before:rounded-full before:bg-ink/30">
                    <RichText segments={b} />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
