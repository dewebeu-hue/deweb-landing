import test from "node:test";
import assert from "node:assert/strict";
import { projectSelectionHref, readProjectSelection } from "./project-selection.ts";
import { priceHelpHref, priceHelpOptions } from "./price-help.ts";

test("price help links preserve the selected need and ignore unrelated packages", () => {
  for (const item of priceHelpOptions) {
    const url = new URL(priceHelpHref(item.id), "https://deweb.hr");
    assert.equal(url.hash, "#kontakt");
    assert.deepEqual(readProjectSelection({
      vrsta: url.searchParams.get("vrsta") ?? undefined,
      pomoc: url.searchParams.get("pomoc") ?? undefined,
      paket: "business",
    }), { type: "prices", packageId: "", helpId: item.id });
  }
  assert.deepEqual(readProjectSelection({ vrsta: "prices", pomoc: ["webshop", "cjenik"] }), { type: "prices", packageId: "", helpId: "" });
  assert.deepEqual(readProjectSelection({ vrsta: "prices", pomoc: "invalid" }), { type: "prices", packageId: "", helpId: "" });
  assert.deepEqual(readProjectSelection({ vrsta: "web", pomoc: "cjenik" }), { type: "web", packageId: "" });
});

test("Service and package links preserve the intended selection without JavaScript", () => {
  const cases = [
    { href: projectSelectionHref("web", "simple"), type: "web", packageId: "simple" },
    { href: projectSelectionHref("web", "business"), type: "web", packageId: "business" },
    { href: projectSelectionHref("shop"), type: "shop", packageId: "" },
    { href: projectSelectionHref("tool"), type: "tool", packageId: "" },
    { href: projectSelectionHref("video"), type: "video", packageId: "" },
    { href: projectSelectionHref("automation"), type: "automation", packageId: "" },
    { href: projectSelectionHref("consulting"), type: "consulting", packageId: "" },
    { href: projectSelectionHref("unsure"), type: "unsure", packageId: "" },
  ] as const;

  for (const item of cases) {
    const url = new URL(item.href, "https://deweb.hr");
    assert.equal(url.pathname, "/");
    assert.equal(url.hash, "#kontakt");
    assert.deepEqual(readProjectSelection({
      vrsta: url.searchParams.get("vrsta") ?? undefined,
      paket: url.searchParams.get("paket") ?? undefined,
    }), { type: item.type, packageId: item.packageId });
  }
});

test("invalid and mismatched URL selections cannot attach a web package", () => {
  assert.deepEqual(readProjectSelection({ vrsta: "tool", paket: "business" }), { type: "tool", packageId: "" });
  assert.deepEqual(readProjectSelection({ vrsta: "web", paket: "unknown" }), { type: "web", packageId: "" });
  assert.deepEqual(readProjectSelection({ vrsta: "invalid", paket: "simple" }), { type: "", packageId: "" });
  assert.deepEqual(readProjectSelection({ vrsta: ["web", "tool"], paket: "simple" }), { type: "", packageId: "" });
});
