import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getDictionary, getLocale } from "@/i18n/server";
import { localePath } from "@/i18n/config";
import { img } from "@/content/images";
import { BlurHeading, Reveal } from "@/components/ui/Motion";

/*
  Round 7 home About strip: the career story in one line ("Engineer turned designer."),
  three traits and a way into /about. A card on the page in both themes, with the whole
  portrait (4:5, the photo's own ratio, so nothing is cropped).
*/
export async function About() {
  const { aboutPage, profile, ui } = await getDictionary();
  const locale = await getLocale();
  const portrait = img("portrait.webp");

  return (
    <section id="about" className="px-4 py-12 md:px-12 md:py-16">
      <div className="grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[32px] border border-ink/10 bg-card p-4 shadow-[var(--card-shadow)] md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] md:gap-10 md:rounded-[40px] md:p-6">
        <div className="p-2 md:p-8">
          <p className="eyebrow flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-accent" />
            {ui.about.tape}
          </p>
          <BlurHeading className="display-m mt-4 max-w-[16ch] text-ink">{aboutPage.homeTitle}</BlurHeading>
          <p className="mt-4 max-w-[540px] text-[16px] leading-[1.55] text-ink-2 md:text-[18px]">{aboutPage.hook}</p>
          <Reveal className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {aboutPage.traits.map((tr, i) => (
              <div key={tr.title} data-reveal className="rounded-[18px] border border-ink/10 bg-surface-3/50 p-4">
                <span className="font-mono text-[11px] text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-2 block text-[15px] leading-tight font-bold tracking-[-0.01em] text-ink">{tr.title}</span>
                <span className="mt-1.5 block text-[13px] leading-snug text-ink-2">{tr.body}</span>
              </div>
            ))}
          </Reveal>
          <Link href={localePath(locale, "/about")} className="btn-accent mt-7">
            {aboutPage.more} <ArrowRight size={18} strokeWidth={2.4} />
          </Link>
        </div>

        {portrait && (
          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] max-md:mx-auto max-md:w-full max-md:max-w-[380px]">
            <Image src={portrait} alt={profile.name} fill sizes="(max-width: 768px) 100vw, 30vw" className="object-cover" />
            <span className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-paper/85 px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] text-ink uppercase backdrop-blur">
              <span className="size-1.5 rounded-full bg-green" /> {profile.location}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
