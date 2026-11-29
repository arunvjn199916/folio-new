"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUp, ArrowUpRight, Music } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { gsap, useGSAP } from "@/lib/gsap";
import { motionDisabled } from "@/lib/a11y/store";
import { LogoMark } from "@/components/brand/Logo";
import { OPEN_MUSIC_EVENT } from "@/components/global/MusicPlayer";

/** How long each verb of the headline stays before the next one draws in. */
const VERB_MS = 2200;

/*
  Round 7 closing: one "stage" panel (dark in the dark theme, tinted in the light theme).
  "LET'S [design → build → ship] AI PEOPLE TRUST.", email / LinkedIn rows and an Email me
  button, then link columns (pages, both résumé versions, elsewhere, location) and the
  bottom bar with an opt-in "Play music". The separate "What are you hiring for?" rows and
  the giant wordmark are gone — they repeated these links and added a screen of scroll.
*/
export function Contact() {
  const { dict, href } = useI18n();
  const { contact, profile, ui } = dict;
  const t = ui.contactUi;
  const [i, setI] = useState(0);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (motionDisabled()) return;
    const id = setInterval(() => setI((n) => (n + 1) % contact.verbs.length), VERB_MS);
    return () => clearInterval(id);
  }, [contact.verbs.length]);

  useGSAP(
    () => {
      if (motionDisabled()) return;
      gsap.from(".ct-row", {
        opacity: 0,
        y: 24,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
      });
    },
    { scope: root },
  );

  const pages = [
    { label: ui.nav.work, href: `${href("/")}#work` },
    { label: ui.nav.journey, href: `${href("/")}#experience` },
    { label: ui.nav.about, href: href("/about") },
    { label: ui.caseStudies.eyebrow, href: href("/case-studies") },
    { label: ui.nav.aiWorkflow, href: href("/ai-workflow") },
    { label: ui.dsDocs.title, href: href("/design-system") },
  ];
  const elsewhere = [
    { label: t.resumeIntl, href: profile.links.resume },
    { label: t.resumeIndia, href: profile.links.resumeIndia },
    { label: "LinkedIn", href: profile.links.linkedin },
    { label: "Behance", href: profile.links.behance },
  ];

  return (
    <footer ref={root} id="contact" className="relative px-2 pt-8 md:px-4">
      <div className="dark-stage relative overflow-hidden rounded-t-[32px] bg-night md:rounded-t-[48px]">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[720px] rounded-full bg-[radial-gradient(closest-side,rgb(var(--c-globe-lit)/0.22),transparent)] blur-2xl"
        />
        <div className="relative grid grid-cols-1 gap-10 px-4 pt-16 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:px-10 md:pt-20">
          <div className="ct-row">
            <p className="eyebrow">{ui.nav.contact}</p>
            <h2 className="display-l mt-4 text-on-night">
              {contact.lead}{" "}
              <span className="relative inline-block">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={i}
                    initial={{ clipPath: "inset(0 100% 0 0)" }}
                    animate={{ clipPath: "inset(0 0% 0 0)" }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
                    className="ct-verb inline-block max-w-full text-accent"
                  >
                    {contact.verbs[i]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <br />
              {contact.line}
            </h2>
          </div>

          <div className="ct-row md:pt-8">
            {[
              {
                label: t.email,
                value: profile.email,
                href: `mailto:${profile.email}`,
              },
              {
                label: "LinkedIn",
                value: profile.links.linkedin.replace("https://www.", "").replace(/\/$/, ""),
                href: profile.links.linkedin,
              },
            ].map((row) => (
              <a
                key={row.label}
                href={row.href}
                target={row.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener"
                className="group flex items-center justify-between gap-6 border-b border-on-night/15 py-4"
              >
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] tracking-[0.14em] text-ink-3 uppercase">{row.label}</span>
                  <span className="mt-1 block truncate text-[clamp(17px,1.6vw,24px)] font-semibold tracking-[-0.02em] text-on-night transition-colors group-hover:text-accent">{row.value}</span>
                </span>
                <ArrowUpRight size={22} className="shrink-0 text-on-night transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            ))}
            <a href={`mailto:${profile.email}`} className="btn-accent mt-7">
              {t.emailMe} <ArrowRight size={18} strokeWidth={2.4} />
            </a>
          </div>
        </div>

        {/* columns */}
        <div className="ct-row relative mt-14 grid grid-cols-2 gap-8 px-4 md:grid-cols-4 md:px-10">
          <LinkColumn title={t.pages} links={pages} />
          <LinkColumn title={t.elsewhere} links={elsewhere} external />
          <div className="col-span-2">
            <p className="font-mono text-[11px] tracking-[0.14em] text-ink-3 uppercase">{t.location}</p>
            <p className="mt-4 text-[15px] font-semibold text-on-night">{profile.location}</p>
            <p className="mt-1 max-w-[360px] text-[14px] text-ink-2">{profile.availability}</p>
          </div>
        </div>

        <div className="relative mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-on-night/10 px-4 pt-5 pb-24 md:pb-5 text-[12px] text-ink-3 md:px-10">
          <span className="flex items-center gap-3">
            <LogoMark className="size-7 shrink-0 text-accent" />
            {t.copyright}
          </span>
          <span className="flex items-center gap-4">
            <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_MUSIC_EVENT))} className="inline-flex min-h-6 items-center gap-1.5 hover:text-on-night">
              <Music size={13} aria-hidden /> {t.music}
            </button>
            <a href={`${href("/")}#top`} className="inline-flex min-h-6 items-center gap-1.5 hover:text-on-night">
              {t.backTop} <ArrowUp size={13} />
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

function LinkColumn({ title, links, external = false }: { title: string; links: { label: string; href: string }[]; external?: boolean }) {
  return (
    <div>
      <p className="font-mono text-[11px] tracking-[0.14em] text-ink-3 uppercase">{title}</p>
      <ul className="mt-4 space-y-1.5 text-[15px]">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener" : undefined}
              className="inline-flex min-h-6 items-center gap-1 py-0.5 text-on-night transition-colors hover:text-accent"
            >
              {l.label} {external && <ArrowUpRight size={13} />}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
