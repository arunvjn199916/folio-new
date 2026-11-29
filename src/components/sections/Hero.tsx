"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { intro } from "@/lib/intro";
import { useI18n } from "@/i18n/client";
import { a11y, motionDisabled } from "@/lib/a11y/store";
import { Globe } from "@/components/hero/Globe";
import { OPEN_CHAT_EVENT } from "@/components/chat/ChatWidget";

const getStill = () => motionDisabled();
const serverStill = () => false;

/** Globe progress the hero plays through on its own (see Globe.tsx for the phases). */
const GLOBE_FROM = 0.34; // already a globe on the right — no full-width horizon behind the text
const GLOBE_TO = 0.95; // the finished portrait
const GLOBE_SECONDS = 3.4;

/*
  Round 7 hero — one screen, one message, one action.
  Availability pill → headline → one line of proof → "View work" (primary), "Resume" and
  "Ask my AI about me". The dot globe sits on the right (below the text on phones) and,
  after the intro, gathers into Arun's portrait on its own: no scroll-jacking, no HUD.
  Reduced motion / Stop animations: finished portrait, no entrance.
*/
export function Hero() {
  const { dict } = useI18n();
  const { hero, profile } = dict;
  const t = dict.ui.hero;
  const root = useRef<HTMLElement>(null);
  const progress = useRef(GLOBE_FROM);
  const [play, setPlay] = useState(false);
  const still = useSyncExternalStore(a11y.subscribe, getStill, serverStill);

  useEffect(() => intro.onRelease(() => setPlay(true)), []);

  // Entrance after the intro: headline words rise out of their masks, the rest fades up,
  // and the globe plays from "globe" to "portrait".
  useGSAP(
    () => {
      if (!play) return;
      const q = gsap.utils.selector(root);
      gsap.set(q("[data-hide]"), { visibility: "visible" });
      if (still) {
        progress.current = GLOBE_TO;
        return;
      }
      const split = SplitText.create(q(".hero-title"), {
        type: "words",
        mask: "words",
        aria: "auto",
      });
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(q(".hero-globe"), { opacity: 0, duration: 1.4, ease: "power2.out" }, 0)
        .from(q(".hero-eyebrow"), { opacity: 0, y: 12, duration: 0.7 }, 0.1)
        .from(split.words, { yPercent: 110, duration: 1.1, stagger: 0.05 }, 0.15)
        .from(q(".hero-fade"), { opacity: 0, y: 16, duration: 0.9, stagger: 0.08 }, 0.55)
        .fromTo(progress, { current: GLOBE_FROM }, { current: GLOBE_TO, duration: GLOBE_SECONDS, ease: "power2.inOut" }, 0.2);
      return () => split.revert();
    },
    { scope: root, dependencies: [play, still] },
  );

  const openChat = () => window.dispatchEvent(new Event(OPEN_CHAT_EVENT));

  return (
    <section ref={root} id="top" className="relative flex min-h-svh flex-col overflow-hidden md:block md:h-svh md:min-h-[640px]">
      {/* soft backdrop */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(90%_70%_at_75%_60%,var(--c-space-2)_0%,transparent_70%)] opacity-70" />

      {/* globe: right half on desktop, its own block under the text on phones */}
      <div className="hero-globe relative order-2 h-[44svh] min-h-[300px] md:absolute md:inset-0 md:h-auto">
        <Globe progress={progress} still={still} label={t.globeLabel} className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing" />
      </div>

      {/* text */}
      <div className="pointer-events-none relative order-1 flex flex-col px-4 pt-[112px] md:absolute md:inset-y-0 md:left-0 md:w-[56%] md:justify-center md:px-12 md:pt-[72px]">
        <div data-hide className="hero-eyebrow invisible flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="flex items-center gap-2 rounded-full border border-ink/15 bg-paper/60 px-3 py-1 text-[12px] font-semibold tracking-[0.04em] text-ink backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-green opacity-60 motion-reduce:animate-none" />
              <span className="relative size-2 rounded-full bg-green" />
            </span>
            {hero.status}
          </span>
          <p className="eyebrow">{hero.eyebrow}</p>
        </div>

        <h1 data-hide className="hero-title invisible mt-5 max-w-[15ch] text-ink md:mt-7">
          {hero.statements.map((group, gi) => (
            <span key={gi} className={gi === 0 ? undefined : "text-accent"}>
              {group.join(" ")}
              {gi < hero.statements.length - 1 && " "}
            </span>
          ))}
        </h1>

        <p data-hide className="hero-fade invisible mt-6 max-w-[560px] text-[16px] leading-[1.55] text-ink-2 md:mt-8 md:text-[18px]">
          {hero.sub}
        </p>

        <div data-hide className="hero-fade pointer-events-auto invisible mt-8 flex flex-wrap items-center gap-3">
          <a href="#work" className="btn-accent">
            {t.viewWork} <ArrowDownRight size={18} strokeWidth={2.2} className="arrow-diag" />
          </a>
          <a href={profile.links.resume} target="_blank" rel="noopener" className="btn-outline">
            {dict.ui.nav.resume} <ArrowUpRight size={18} />
          </a>
          <button
            type="button"
            onClick={openChat}
            className="inline-flex min-h-12 items-center gap-2 rounded-full px-3 text-[14px] font-semibold text-ink-2 underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
          >
            <Sparkles size={16} aria-hidden /> {t.ask}
          </button>
        </div>
      </div>
    </section>
  );
}
