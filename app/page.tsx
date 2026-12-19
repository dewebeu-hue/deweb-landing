import Image from "next/image";
import type { Metadata } from "next";
import { ProblemForm } from "./problem-form";
import { ProjectLink } from "./project-link";
import { AutomationDemo } from "./automation-demo";
import { Process } from "./process";
import { ScrollReveal } from "./scroll-reveal";
import { Portfolio } from "./portfolio";
import { ServiceHero } from "./service-hero";
import { Film } from "./studio-film";
import { Icon } from "./ui-icon";
import { readProjectSelection, type ProjectSelectionParams } from "../lib/project-selection";
import { webOfferTerms, webPackages } from "../lib/web-packages";
import { organization, SITE_ORIGIN } from "../lib/seo-policy";
import { servicePaths } from "../lib/studio-paths";

const title = "deweb | Web stranice, aplikacije, video i AI automatizacija";
const description = "Kreativno-tehnološki studio za izradu web stranica, webshopova i SaaS aplikacija, video oglase i automatizaciju poslovanja. Pogledajte projekte i pošaljite upit.";
export const metadata: Metadata = {
  title, description,
  verification: { google: "qe6JeUzYOWeGNXwPKjpDcjMFxB9m-lCCwGwP32mcCHM" },
  openGraph: {
    title, description, url: SITE_ORIGIN + "/", siteName: "deweb",
    images: [{ url: "/og-deweb.png", width: 1200, height: 630, alt: "deweb — kreativno-tehnološki studio" }],
    locale: "hr_HR", type: "website",
  },
  twitter: { card: "summary_large_image" },
};

const services = [
  ["web-stranice", "Web stranice i webshopovi", "web", "Posjetitelj vidi ponudu, ali ne zna što odabrati?", "Uređujemo sadržaj, dizajniramo stranice i povezujemo katalog s naplatom i dostavom. Kupca vodimo od prvog pregleda do upita ili kupnje."],
  ["interni-alati", "Aplikacije i SaaS", "tool", "Tim vodi isti posao u nekoliko tablica?", "Razvijamo aplikacije u kojima svatko vidi svoje zadatke, rokove i status narudžbe. Za SaaS proizvode oblikujemo i pristup različitim korisničkim računima."],
  ["produkcija", "Reklamni video", "video", "Kako prikazati vrijednost proizvoda u nekoliko sekundi?", "Odabiremo jednu poruku, pišemo scenarij i montiramo video u formatima za Reels, TikTok i YouTube Shorts. Tekstom i kadrovima prenosimo poruku i bez zvuka."],
  ["automatizacija", "AI i automatizacija", "automation", "Prepisujete podatke iz e-pošte u poslovni sustav?", "Povezujemo vaš pretinac i poslovni softver. AI može prepoznati podatke iz upita i pripremiti nacrt ponude koji vaš tim provjerava prije slanja."],
  ["savjetovanje", "Poslovno savjetovanje", "consulting", "Znate gdje posao zapinje, ali ne i što prvo promijeniti?", "Prolazimo jedan stvarni primjer, bilježimo gdje se gubi vrijeme i predlažemo redoslijed promjena, uključujući što možete riješiti postojećim alatima."],
] as const;

const stages = [
  ["Razgovor", "Na primjeru jednog kupca ili radnog zadatka utvrđujemo što želite promijeniti."],
  ["Plan", "Dogovaramo opseg, rok i cijenu. Skica, prototip ili scenarij pokazuju smjer prije izrade."],
  ["Izvedba", "Isprobavate radnu verziju. Zajedno prolazimo ključne korake i ugrađujemo dogovorene izmjene."],
  ["Predaja", "Provjeravamo završnu verziju i predajemo materijale i pristupe. Objavu dogovaramo s vama."],
];

function ServiceVisual({ type }: {type: typeof services[number][2]}) {
  const visual = {
    web: ["moira", "MOIRA", "WooCommerce · Novo sučelje"],
    tool: ["idesh", "idesh", "Pretraga prijevoza"],
    video: ["studio-poster", "deweb", "Kadar iz videa studija"],
    automation: ["", "Obrada upita", "Primjer automatizacije"],
    consulting: ["", "Plan projekta", "Primjer savjetovanja"],
  }[type];
  const steps = type === "automation" ? ["E-pošta kupca", "Nacrt ponude", "Vaša potvrda"] : ["Gdje zapinje prodaja?", "Što možemo isprobati?", "Kako ćemo znati da radi?"];
  return <figure className={"service-image visual-" + type}>
    <figcaption><span>{visual[1]}</span>{visual[2]}</figcaption>
    {visual[0] ? <Image src={"/work/" + visual[0] + ".webp"} alt="" width={1120} height={type === "video" ? 630 : 573} unoptimized /> :
      <ol>{steps.map((step,i) => <li key={step}><span>0{i+1}</span> {step}</li>)}</ol>}
  </figure>;
}

function Packages() {
  return <details className="packages">
    <summary>Web paketi i cijene <Icon name="plus" /></summary>
    {webPackages.map(item => <article key={item.id}>
      <h3>{item.name} · {item.price.toLocaleString("hr-HR")} €</h3>
      <p>{item.scope}.</p>
      <ul>{item.features.map(f => <li key={f}>{f}</li>)}</ul>
      <ProjectLink className="text-link" type="web" packageId={item.id}>Upit za paket {item.name} <Icon name="up-right" /></ProjectLink>
    </article>)}
    <p>{webOfferTerms.tax} {webOfferTerms.exclusions}</p>
    <p>{webOfferTerms.external} {webOfferTerms.delivery}</p>
    <details id="pitanja" className="packages"><summary>Domena, uređivanje i održavanje <Icon name="plus" /></summary>
      {[webOfferTerms.ownership, webOfferTerms.editing, webOfferTerms.maintenance, webOfferTerms.managedHosting].map(text => <p key={text}>{text}</p>)}
    </details>
  </details>;
}

export default async function Home({ searchParams }: { searchParams: Promise<ProjectSelectionParams> }) {
  const initialSelection = readProjectSelection(await searchParams);
  return (
    <main id="sadrzaj" className="studio">
      <link rel="canonical" href={`${SITE_ORIGIN}/`} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      <ScrollReveal />
      <section id="vrh" className="hero-surface" aria-labelledby="hero-title"><ServiceHero /></section>
      <Portfolio />
      <section className="frame section studio-services" id="usluge" aria-labelledby="services-title">
        <div className="service-content">
          <p className="kicker">Usluge</p>
          <h2 id="services-title">Od prvog klika do isporuke.</h2>
          {services.map(([id, name, type, problem, answer], i) =>
            <details name="usluge-studija" className="service" id={id} key={id} open={i === 0}>
              <summary><span>0{i + 1}</span>{name}<Icon name="right" /></summary>
              <div>
                <ServiceVisual type={type} />
                <h3>{problem}</h3>
                <p>{answer}</p>
                <div className="shop-links service-pages">
                  <a href={servicePaths[type]}>{type === "web" ? "Izrada web stranica" : <>Više o usluzi<span className="sr-only"> {name}</span></>} <Icon name="right" /></a>
                  {type === "web" && <a href={servicePaths.shop}>Izrada webshopa <Icon name="right" /></a>}
                </div>
                {type === "automation" && <a className="demo-jump" href="#primjer-automatizacije">Isprobajte obradu upita <Icon name="down" /></a>}
                <ProjectLink type={type} className="text-link">{type === "web" ? "Upit za web stranicu" : "Pošaljite upit"} <Icon name="up-right" />{type !== "web" && <span className="sr-only"> za {name}</span>}</ProjectLink>
                {type === "web" && <>
                  <div className="shop-links" id="webshopovi">
                    <ProjectLink className="text-link" type="shop">Upit za webshop <Icon name="up-right" /></ProjectLink>
                    <a href="/alati/kalkulator-cijene-webshopa">Kalkulator cijene webshopa</a>
                    <a href="/tehnicka-provjera-weba">Tehnička provjera weba</a>
                  </div>
                  <Packages />
                </>}
              </div>
            </details>)}
        </div>
      </section>
      <AutomationDemo />
      <section className="dark-band" id="studio" aria-labelledby="film-title">
        <div className="frame section production">
          <div>
            <p className="kicker">Kreativni studio</p>
            <h2 id="film-title">Vaša priča u nekoliko sekundi.</h2>
            <p>Od prve ideje do montaže za društvene mreže. Pogledajte kako smo u 12 sekundi predstavili usluge našeg studija pokretom i tipografijom.</p>
            <ProjectLink type="video" className="text-link">Želim reklamni video <Icon name="up-right" /></ProjectLink>
          </div>
          <figure><Film poster /><figcaption>deweb · Promotivni video <span>00:12 · Bez zvuka</span></figcaption></figure>
        </div>
      </section>
      <section className="section frame stages" id="proces" aria-labelledby="process-title">
        <div className="reveal-on-scroll" data-reveal>
          <p className="kicker">Kako radimo</p>
          <h2 id="process-title">Od razgovora do predaje.</h2>
          <Process stages={stages} />
        </div>
      </section>
      <section id="kontakt" className="section contact-section" aria-labelledby="contact-title">
        <div className="frame split-section">
          <div className="contact-intro">
            <p className="kicker">Poslovni upit</p>
            <h2 id="contact-title" tabIndex={-1}>Razgovarajmo o projektu<span>.</span></h2>
            <address><a href="mailto:dinko@deweb.hr">dinko@deweb.hr <Icon name="up-right" /></a></address>
          </div>
          <div id="problem-form"><ProblemForm initialSelection={initialSelection} /></div>
        </div>
      </section>
    </main>
  );
}
