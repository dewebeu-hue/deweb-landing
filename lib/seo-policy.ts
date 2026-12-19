import type { Metadata } from "next";

export const SITE_ORIGIN = "https://deweb.hr";

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": SITE_ORIGIN + "/#organization",
  name: "deweb",
  legalName: "deweb j.d.o.o.",
  url: SITE_ORIGIN + "/",
  logo: SITE_ORIGIN + "/deweb-logo.svg",
  email: "dinko@deweb.hr",
} as const;

export function deploymentRobots(vercelEnv?: string): Metadata["robots"] {
  return vercelEnv === "preview" || vercelEnv === "development"
    ? { index: false, follow: false }
    : undefined;
}
