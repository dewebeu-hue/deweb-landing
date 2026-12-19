import type { Metadata } from "next";
import Image from "next/image";
import { servicePaths, studyPaths } from "../lib/studio-paths";
import { services, type Service } from "../lib/studio-services";
import { publishedProjects } from "../lib/portfolio-projects";
import { projectSelectionHref } from "../lib/project-selection";
import { webPackages, webOfferTerms } from "../lib/web-packages";
import { webshopPricingForEnvironment } from "../lib/webshop-price-config";
import { estimateWebshop, formatWebshopRange } from "../lib/webshop-price";
import { AutomationDemo } from "./automation-demo";
import { Film } from "./studio-film";
import { Icon } from "./ui-icon";

export function serviceMetadata(service: Service): Metadata {
  const { title, description } = services[service];
  const url = servicePaths[service];
  return {
    title: title + " | deweb", description, alternates: { canonical: url },
    openGraph: { title, description, url, locale: "hr_HR", siteName: "deweb", images: ["/og-deweb.png"] },
  };
}

function WebPackages() {
  return <section className="frame split-section section">
    <h2>Paketi i cijene</h2>
    <div className="body-copy offer-list">
      {webPackages.map(item => <article key={item.id}>
        <h3>{item.name} · {item.price.toLocaleString("hr-HR")} €</h3>
        <p>{item.scope}.</p>
        <ul>{item.features.map(f => <li key={f}>{f}</li>)}</ul>
        <a className="text-link" href={projectSelectionHref("web", item.id)}>Upit za paket {item.name} <Icon name="up-right" /></a>
      </article>)}
      <p>{webOfferTerms.tax} {webOfferTerms.exclusions}</p>
      <p>{webOfferTerms.external} {webOfferTerms.delivery}</p>
      <a className="text-link" href={servicePaths.shop}>Trebate webshop? <Icon name="right" /></a>
    </div>
  </section>;
}

function ShopPrices() {
  const config = webshopPricingForEnvironment(process.env.VERCEL_ENV);
  const examples = [
    ["Do 20 proizvoda uz samostalan unos", "upTo20", "self"],
    ["Od 51 do 200 proizvoda uz uvoz iz tablice", "from51To200", "import"],
  ] as const;
  return <section className="frame section split-section">
    <h2>Koliko košta novi webshop?</h2>
    <div className="body-copy">
      <p>Na cijenu utječu veličina kataloga, priprema podataka i povezivanje s drugim sustavima. Oba primjera uključuju standardnu kupnju na jednom jeziku.</p>
      {config.approval !== "draft" && <dl className="scope-list shop-estimates">{examples.map(([label, catalogSize, contentSupport]) => {
        const { range } = estimateWebshop({ projectType: "new", catalogSize, contentSupport, specialMode: "standard", specialNeeds: [] }, config);
        return range && <div key={label}><dt>{label}</dt><dd>{formatWebshopRange(range)}</dd></div>;
      })}</dl>}
      <p>{config.approval === "preview" && "Prijedlog cjenika za pregled. "}Iznosi su okvirni. {config.taxDisplay} Domenu, hosting i dodatne licence dogovaramo zasebno.</p>
      <a className="text-link" href="/alati/kalkulator-cijene-webshopa">Izračunajte cijenu za svoj katalog <Icon name="right" /></a>
    </div>
  </section>;
}

function Example({ service }: { service: Service }) {
  if (service === "automation") return <AutomationDemo />;
  if (service === "web") return <WebPackages />;
  if (service === "video") return <section className="dark-band">
    <div className="frame section production">
      <div><p className="kicker">Kreativni studio</p><h2>deweb u 12 sekundi.</h2>
        <p>Četiri usluge predstavili smo kratkim nizom kadrova. Tipografija vodi gledatelja kroz poruku, pa se oglas može pratiti i bez zvuka.</p>
      </div>
      <figure><Film poster /><figcaption>deweb · Promotivni video <span>00:12 · Bez zvuka</span></figcaption></figure>
    </div>
  </section>;
  if (service !== "tool" && service !== "shop") return null;
  const shop = service === "shop";
  const project = publishedProjects.find(item => item.name === (shop ? "MOIRA" : "idesh"))!;
  return <section className="feature-case">
    <div className="frame section production">
      <div><p className="kicker">Iz prakse · {project.name}</p>
        <h2>{shop ? "Nova trgovina na poznatom sustavu." : "Jedan put, dva sučelja."}</h2>
        <p>{project.summary}</p>
        <a className="text-link" href={shop ? studyPaths.MOIRA : studyPaths.idesh}>Pogledajte projekt {project.name} <Icon name="right" /></a>
      </div>
      <Image src={project.image} width={1120} height={573} unoptimized alt={project.alt} />
    </div>
  </section>;
}

const related: Record<Service, [string,string]> = {
  shop: ["/alati/kalkulator-cijene-webshopa", "Kalkulator cijene webshopa"],
  web: [servicePaths.maintenance, "Održavanje web stranica"],
  tool: [servicePaths.automation, "Automatizacija poslovanja"],
  automation: [servicePaths.tool, "Aplikacije po mjeri"],
  video: ["/#studio", "Kreativni studio"],
  consulting: [servicePaths.automation + "#primjer-automatizacije", "Isprobajte primjer automatizacije"],
  maintenance: ["/tehnicka-provjera-weba", "Tehnička provjera weba"],
};

export function ServicePage({ service }: { service: Service }) {
  const copy = services[service];
  const inquiry = projectSelectionHref(service === "maintenance" ? "web" : service);
  const [url, label] = related[service];
  return <main className="studio detail-page" id="sadrzaj">
    <header className="dark-band">
      <div className="frame detail-hero">
        <div><a className="kicker" href="/#usluge">Usluge studija</a><h1>{copy.heading}<span>.</span></h1></div>
        <div><p>{copy.lead}</p>
          <a className="button" href={inquiry}>{copy.action} <Icon name="up-right" /></a>
        </div>
      </div>
    </header>
    <section className="frame split-section section">
      <h2>{copy.scope}</h2>
      <dl className="scope-list">{copy.steps.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
    </section>
    <Example service={service} />
    {service === "shop" && <ShopPrices />}
    <section className="frame section split-section detail-end">
      <h2>Odakle krenuti?</h2>
      <div className="body-copy"><p>{copy.prompt}</p>
        <div className="hero-actions"><a className="button" href={inquiry}>{copy.action} <Icon name="up-right" /></a>
          <a className="text-link" href={url}>{label} <Icon name="right" /></a></div>
      </div>
    </section>
  </main>;
}
