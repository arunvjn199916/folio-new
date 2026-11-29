"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { blip, intro } from "@/lib/intro";
import { useI18n } from "@/i18n/client";
import { isLocale } from "@/i18n/config";
import { motionDisabled } from "@/lib/a11y/store";
import { INTRO_KEY_SERVER } from "@/lib/preferences/keys";

/*
  Intro, about 3.5 seconds, home page only, once per visitor:
  a crosshair draws from the centre and splits into a 3×3 grid whose centre cell hugs each
  greeting (Hello → வணக்கம் → …), then ends on the name and fades to the page.
  No gate and no sound by default: recruiters open the site from links, often several times,
  so the intro never stands between them and the work. Deep links (a case study, /about)
  skip it entirely, as do reduced motion and repeat visits. Esc, a click or "Skip" ends it.
*/

function seenBefore() {
  try {
    return localStorage.getItem(INTRO_KEY_SERVER) === "1";
  } catch {
    return false;
  }
}

export function Loader() {
  const { greetings, ui, profile } = useI18n().dict;
  const t = ui.loader;
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(true);
  const [run, setRun] = useState(false);
  const finished = useRef(false);

  const done = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    try {
      localStorage.setItem(INTRO_KEY_SERVER, "1");
    } catch {}
    intro.release();
    intro.lenis?.start();
    setMounted(false);
  }, []);

  // Only the home page (/en, /ta, /hi) plays the intro, and only the first time.
  useEffect(() => {
    const seg = pathname.split("/").filter(Boolean);
    const home = seg.length === 1 && isLocale(seg[0]);
    if (!home || seenBefore() || motionDisabled()) {
      done();
      return;
    }
    window.scrollTo(0, 0);
    intro.lenis?.stop();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the decision needs the browser (storage, path)
    setRun(true);
    const failsafe = setTimeout(done, 8000);
    const lenisLate = setTimeout(() => intro.lenis?.stop(), 50); // Lenis may mount after us
    return () => {
      clearTimeout(failsafe);
      clearTimeout(lenisLate);
    };
  }, [done, pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && done();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [done]);

  useEffect(() => {
    if (!run || !root.current) return;
    const el = root.current;
    const q = gsap.utils.selector(el);
    const W = window.innerWidth;
    const H = window.innerHeight;
    const word = q(".lg-word")[0] as HTMLElement;
    const measure = q(".lg-measure")[0] as HTMLElement;
    const cell = { w: 0, h: Math.min(88, H * 0.12) };

    const sizeFor = (text: string) => {
      measure.textContent = text;
      return measure.offsetWidth + 48;
    };
    const placeLines = () => {
      gsap.set(q(".lg-v1"), { x: W / 2 - cell.w / 2 });
      gsap.set(q(".lg-v2"), { x: W / 2 + cell.w / 2 });
      gsap.set(q(".lg-h1"), { y: H / 2 - cell.h / 2 });
      gsap.set(q(".lg-h2"), { y: H / 2 + cell.h / 2 });
      gsap.set(q(".lg-labels"), {
        "--cw": `${cell.w}px`,
        "--ch": `${cell.h}px`,
      });
      gsap.set(q(".lg-cell"), {
        width: cell.w,
        height: cell.h,
        x: W / 2 - cell.w / 2,
        y: H / 2 - cell.h / 2,
      });
    };

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: done,
    });

    // Crosshair: dot → full lines
    tl.set(q(".lg-v1, .lg-v2"), { x: W / 2, scaleY: 0, opacity: 1 }, 0);
    tl.set(q(".lg-h1, .lg-h2"), { y: H / 2, scaleX: 0, opacity: 1 }, 0);
    tl.to(q(".lg-v1, .lg-v2"), { scaleY: 1, duration: 0.55, ease: "power3.inOut" }, 0.05);
    tl.to(q(".lg-h1, .lg-h2"), { scaleX: 1, duration: 0.55, ease: "power3.inOut" }, 0.05);

    // Split into the grid around the first greeting
    tl.call(
      () => {
        cell.w = sizeFor(greetings[0]);
        word.textContent = greetings[0];
      },
      [],
      0.6,
    );
    tl.to(q(".lg-v1"), { x: () => W / 2 - cell.w / 2, duration: 0.4, ease: "power3.inOut" }, 0.62);
    tl.to(q(".lg-v2"), { x: () => W / 2 + cell.w / 2, duration: 0.4, ease: "power3.inOut" }, 0.62);
    tl.to(q(".lg-h1"), { y: () => H / 2 - cell.h / 2, duration: 0.4, ease: "power3.inOut" }, 0.62);
    tl.to(q(".lg-h2"), { y: () => H / 2 + cell.h / 2, duration: 0.4, ease: "power3.inOut" }, 0.62);
    tl.call(placeLines, [], 1.03);
    tl.fromTo(q(".lg-word"), { opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.25 }, 0.95);
    tl.fromTo(q(".lg-label"), { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.04 }, 1.0);

    // Greetings, then the name on a solid block
    let at = 1.3;
    const list = [...greetings.slice(1), `${profile.name.toUpperCase()}.`];
    list.forEach((g, i) => {
      const last = i === list.length - 1;
      tl.to(q(".lg-word"), { opacity: 0, duration: 0.1, ease: "power1.in" }, at);
      tl.call(
        () => {
          cell.w = sizeFor(g);
          word.textContent = g;
          blip(last ? 440 : 600 + i * 40, 0.05, 0.025);
        },
        [],
        at + 0.1,
      );
      tl.to(q(".lg-v1"), { x: () => W / 2 - cell.w / 2, duration: 0.22, ease: "power2.out" }, at + 0.1);
      tl.to(q(".lg-v2"), { x: () => W / 2 + cell.w / 2, duration: 0.22, ease: "power2.out" }, at + 0.1);
      tl.to(q(".lg-labels"), { "--cw": () => `${cell.w}px`, duration: 0.22, ease: "power2.out" }, at + 0.1);
      tl.set(q(".lg-cell"), { width: () => cell.w, x: () => W / 2 - cell.w / 2 }, at + 0.1);
      tl.to(q(".lg-word"), { opacity: last ? 1 : 0.85, duration: 0.12 }, at + 0.12);
      if (last) {
        tl.to(q(".lg-cell"), { opacity: 1, duration: 0.15 }, at + 0.1);
        tl.set(q(".lg-word"), { color: "var(--c-on-crimson)" }, at + 0.1);
      }
      at += last ? 0.6 : 0.28;
    });

    // Hand-off: the page shows through and the hero starts its entrance
    tl.to(q(".lg-lines, .lg-labels, .lg-center"), { opacity: 0, duration: 0.3, ease: "power2.in" }, at);
    tl.call(() => intro.release(), [], at + 0.05);
    tl.to(el, { opacity: 0, duration: 0.4, ease: "power1.out" }, at + 0.1);

    return () => {
      tl.kill();
    };
  }, [run, done, greetings, profile.name]);

  if (!mounted) return null;

  return (
    <div ref={root} onClick={done} data-intro-root className="fixed inset-0 z-[100] overflow-hidden select-none" aria-label={t.intro} role="dialog">
      <div className="absolute inset-0 bg-loader" />

      <div className="lg-center pointer-events-none absolute inset-0">
        <div className="lg-lines">
          <span className="lg-v1 absolute top-0 left-0 h-full w-px origin-center bg-ink/15 opacity-0" />
          <span className="lg-v2 absolute top-0 left-0 h-full w-px origin-center bg-ink/15 opacity-0" />
          <span className="lg-h1 absolute top-0 left-0 h-px w-full origin-center bg-ink/15 opacity-0" />
          <span className="lg-h2 absolute top-0 left-0 h-px w-full origin-center bg-ink/15 opacity-0" />
        </div>
        <span className="lg-cell absolute top-0 left-0 bg-crimson opacity-0" />
        <div className="lg-labels absolute inset-0 font-mono text-[9px] tracking-[0.16em] text-ink-3" style={{ ["--cw" as string]: "0px", ["--ch" as string]: "88px" }}>
          {[
            [t.labels[0], "right", "top"],
            [t.labels[1], "left", "top"],
            [t.labels[2], "right", "bottom"],
            [t.labels[3], "left", "bottom"],
          ].map(([label, side, v]) => (
            <span
              key={label}
              className="lg-label absolute opacity-0"
              style={{
                [side === "right" ? "right" : "left"]: `calc(50% + var(--cw) / 2 + 8px)`,
                [v === "top" ? "bottom" : "top"]: `calc(50% + var(--ch) / 2 + 6px)`,
              }}
            >
              {label}
            </span>
          ))}
        </div>
        <div className="absolute inset-0 grid place-items-center">
          <span className="lg-word font-display text-[clamp(38px,5.2vw,76px)] leading-none font-[650] tracking-[-0.045em] text-ink uppercase opacity-0" />
        </div>
        <span className="lg-measure invisible absolute top-0 left-0 font-display text-[clamp(38px,5.2vw,76px)] leading-none font-[650] tracking-[-0.045em] whitespace-nowrap uppercase" aria-hidden />
      </div>

      <button onClick={done} className="absolute right-5 bottom-5 rounded-full px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-ink-3 hover:bg-ink/5 hover:text-ink">
        {t.skip}
      </button>
    </div>
  );
}
