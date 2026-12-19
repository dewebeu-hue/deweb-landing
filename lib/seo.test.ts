import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { deploymentRobots, SITE_ORIGIN } from "./seo-policy.ts";
import sitemap from "../app/sitemap.ts";
import robots from "../app/robots.ts";
import { servicePaths, studyPaths } from "./studio-paths.ts";
import { services } from "./studio-services.ts";

const root = process.cwd();

test("landing metadata covers the studio services and retains a canonical URL", () => {
  const page = readFileSync(join(root, "app", "page.tsx"), "utf8");

  assert.match(page, /Web stranice, aplikacije, video i AI automatizacija/);
  assert.match(page, /Kreativno-tehnološki studio za izradu web stranica, webshopova i SaaS aplikacija/);
  assert.match(page, /metadata: Metadata = \{\s+title, description,/);
  assert.match(page, /<link rel="canonical" href=\{`\$\{SITE_ORIGIN\}\/`\} \/>/);
  assert.match(page, /url: "\/og-deweb\.png"/);
});

test("production is indexable and Vercel preview/development are not", () => {
  assert.equal(deploymentRobots("production"), undefined);
  assert.deepEqual(deploymentRobots("preview"), { index: false, follow: false });
  assert.deepEqual(deploymentRobots("development"), { index: false, follow: false });
  assert.equal(deploymentRobots(), undefined);
});

test("sitemap includes all public tools, services and case studies exactly once", () => {
  assert.equal(SITE_ORIGIN, "https://deweb.hr");
  assert.deepEqual(sitemap(), [
    { url: "https://deweb.hr/" },
    { url: "https://deweb.hr/tehnicka-provjera-weba" },
    { url: "https://deweb.hr/alati/sidrene-cijene" },
    { url: "https://deweb.hr/alati" },
    { url: "https://deweb.hr/alati/kalkulator-cijene-webshopa" },
    ...Object.values(servicePaths).map(path => ({ url: SITE_ORIGIN + path })),
    ...Object.values(studyPaths).map(path => ({ url: SITE_ORIGIN + path })),
  ]);
  assert.equal(new Set(sitemap().map(item => item.url)).size, 14);
  for (const { url } of sitemap()) {
    const path = new URL(url).pathname;
    const source = readFileSync(join(root, "app", path, "page.tsx"), "utf8");
    assert.doesNotMatch(source, /index:\s*false/);
  }
});

test("each service and study renders its own metadata and content", () => {
  for (const [service,path] of Object.entries(servicePaths)) {
    const source = readFileSync(join(root, "app", path, "page.tsx"), "utf8");
    assert.ok(source.includes(`serviceMetadata("${service}")`));
    assert.ok(source.includes(`service="${service}"`));
  }
  for (const [name,path] of Object.entries(studyPaths)) {
    const source = readFileSync(join(root, "app", path, "page.tsx"), "utf8");
    assert.ok(source.includes(`studyMetadata("${name}")`));
    assert.ok(source.includes(`name="${name}"`));
  }
  for (const key of ["title", "description", "heading"] as const) {
    assert.equal(new Set(Object.values(services).map(service => service[key])).size, Object.keys(servicePaths).length);
  }
});

test("robots allows crawlers to see noindex on draft pages", () => {
  const rules = robots();
  assert.deepEqual(rules.rules, { userAgent: "*", allow: "/", disallow: "/api/" });
  assert.equal(rules.sitemap, "https://deweb.hr/sitemap.xml");
});
