import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "../lib/seo-policy.ts";
import { servicePaths, studyPaths } from "../lib/studio-paths.ts";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_ORIGIN}/` },
    { url: `${SITE_ORIGIN}/tehnicka-provjera-weba` },
    { url: `${SITE_ORIGIN}/alati/sidrene-cijene` },
    { url: `${SITE_ORIGIN}/alati` },
    { url: `${SITE_ORIGIN}/alati/kalkulator-cijene-webshopa` },
    ...[...Object.values(servicePaths), ...Object.values(studyPaths)].map(path => ({ url: SITE_ORIGIN + path })),
  ];
}
