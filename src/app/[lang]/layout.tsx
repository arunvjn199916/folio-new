import type { Metadata, Viewport } from "next";
import { Geist, Manrope, Instrument_Serif, Caveat, DM_Mono, Noto_Sans_Tamil, Noto_Sans_Devanagari } from "next/font/google";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/global/SmoothScroll";
import { Nav } from "@/components/global/Nav";
import { PageProgress } from "@/components/global/PageProgress";
import { MusicPlayer } from "@/components/global/MusicPlayer";
import { RobotCursor } from "@/components/global/RobotCursor";
import { Loader } from "@/components/loader/Loader";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { A11yPanel } from "@/components/a11y/A11yPanel";
import { A11yOverlays } from "@/components/a11y/A11yOverlays";
import { I18nProvider } from "@/i18n/client";
import { getDictionary, getLocale } from "@/i18n/server";
import { locales, localeMeta } from "@/i18n/config";
import { headScript } from "@/lib/preferences/headScript";
import { InlineScript } from "@/components/global/InlineScript";
import { SITE_URL } from "@/lib/site";
import "../globals.css";
import "../a11y.css";

// v2: Manrope carries display and body; Geist stays for the Aura design-system docs.
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const instrument = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"] });
const dmMono = DM_Mono({ variable: "--font-dm-mono", subsets: ["latin"], weight: ["400", "500"] });
// Clash/Geist are Latin-only; these cover Tamil and Hindi text (unicode-range scoped, so
// they only download when those scripts actually appear on the page).
const notoTamil = Noto_Sans_Tamil({ variable: "--font-noto-tamil", subsets: ["tamil"], weight: ["400", "600", "700"] });
const notoDeva = Noto_Sans_Devanagari({ variable: "--font-noto-deva", subsets: ["devanagari"], weight: ["400", "600", "700"] });
// Used only by the "Readable font" accessibility adjustment.
// Self-hosted (SIL OFL): next/font/google has no fallback metrics for this family and logs a
// warning on every compile; the local loader doesn't need them.
const readable = localFont({
  src: "../../fonts/AtkinsonHyperlegibleNext-Variable.woff2",
  weight: "200 800",
  variable: "--font-readable",
  preload: false,
  adjustFontFallback: false,
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary();
  return {
    metadataBase: new URL(SITE_URL),
    title: dict.ui.meta.title,
    description: dict.ui.meta.description,
    openGraph: { title: dict.ui.meta.title, description: dict.ui.meta.description, type: "website", locale: localeMeta[locale].og },
    twitter: { card: "summary_large_image", title: dict.ui.meta.title, description: dict.ui.meta.description },
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(locales.map((l) => [localeMeta[l].htmlLang, `/${l}`])),
    },
    robots: { index: true, follow: true },
  };
}

// Browser chrome colour; mirrors --c-paper for each theme in globals.css (metadata needs literals).
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f3ee" },
    { media: "(prefers-color-scheme: dark)", color: "#100001" },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  const dict = await getDictionary();
  const fonts = [manrope, geist, instrument, caveat, dmMono, notoTamil, notoDeva, readable].map((f) => f.variable).join(" ");

  return (
    // data-theme / data-a11y-* are set by the head script before paint, so the server
    // markup intentionally differs from the DOM React hydrates.
    <html lang={localeMeta[locale].htmlLang} className={fonts} suppressHydrationWarning>
      <head>
        <InlineScript html={headScript} />
      </head>
      <body>
        <I18nProvider locale={locale} dict={dict}>
          <a href="#main" className="skip-link">
            {dict.ui.skipToContent}
          </a>
          <SmoothScroll />
          <Loader />
          <Nav />
          <PageProgress />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <MusicPlayer />
          <RobotCursor />
          <ChatWidget />
          <A11yPanel />
          <A11yOverlays />
        </I18nProvider>
      </body>
    </html>
  );
}
