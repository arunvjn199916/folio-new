import type { MetadataRoute } from "next";
import { projects, isPublished } from "@/content/projects";
import { locales, localeMeta } from "@/i18n/config";
import { SITE_URL } from "@/lib/site";

const base = SITE_URL;
const paths = ["", "/about", "/case-studies", "/design-system", "/ai-workflow", ...projects.filter((p) => isPublished(p) && !p.href).map((p) => `/work/${p.slug}`)];

// Every page in every language, each listing its translations (hreflang).
export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((l) => ({
      url: `${base}/${l}${path}`,
      alternates: { languages: Object.fromEntries(locales.map((x) => [localeMeta[x].htmlLang, `${base}/${x}${path}`])) },
    })),
  );
}
