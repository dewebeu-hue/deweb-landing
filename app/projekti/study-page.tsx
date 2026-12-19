import type { Metadata } from "next";
import Image from "next/image";
import { publishedProjects } from "../../lib/portfolio-projects";
import { projectSelectionHref } from "../../lib/project-selection";
import { servicePaths, studyPaths } from "../../lib/studio-paths";
import { Collection, Travel } from "../project-demos";
import { Icon } from "../ui-icon";

type StudyName = keyof typeof studyPaths;

const studies = {
  MOIRA: {
    title: "MOIRA – redizajn WooCommerce webshopa",
    lead: "Kako pokazati sitan vez na haljini kupcu koji kupuje na telefonu? Za MOIRA-u smo promijenili način pregleda kolekcije, a zadržali postojeći WooCommerce.",
    question: "Kako približiti detalj tkanine?",
    steps: [
      ["Problem", "Fotografija cijele haljine pokazuje kroj, ali na malom ekranu teško je razaznati uzorak veza. Kupac uz to mora znati koju je veličinu odabrao."],
      ["Pristup", "Odvojili smo ono što treba promijeniti za kupca od onoga što već radi u trgovini. Zadržali smo WooCommerce, a pozornost usmjerili na fotografiju i izbor varijante."],
      ["Izvedba", "U novom sučelju kupac može na istome mjestu prijeći s cijele haljine na detalj tkanine i odabrati veličinu. Odabrana veličina ostaje vidljiva uz naziv proizvoda."],
    ],
    result: "Kupac može provjeriti vez izbliza i vratiti se na cijeli proizvod bez ponovnog odabira veličine. Isprobajte to na primjeru crvene haljine.",
    demo: "Povećajte vez i odaberite veličinu",
    service: "shop", action: "Želim sličan webshop", link: "Izrada webshopa",
  },
  idesh: {
    title: "idesh – razvoj web aplikacije za prijevoz",
    lead: "Putniku treba prijevoz za određeni dan, a prijevozniku jasan upit. U platformi idesh povezali smo pretragu putovanja s izravnim upitom prijevozniku.",
    question: "Koji su podaci važni za odgovor?",
    steps: [
      ["Problem", "Za dogovor o vožnji sama relacija nije dovoljna. Prijevoznik treba znati smjer, datum i broj putnika, a putnik želi poslati upit bez otvaranja računa."],
      ["Pristup", "Razdvojili smo dva posla. Putnik pretražuje mogućnosti putovanja i šalje upit. Prijevoznik radi s primljenim upitima u zasebnom sučelju."],
      ["Izvedba", "Polazište, odredište, datum i broj putnika dio su pretrage. Nakon odabira putnik se može javiti izravno prijevozniku. Slanje upita ostaje odvojeno od potvrde vožnje."],
    ],
    result: "Putnik može poslati upit bez prijave, a prijevoznik dobiva podatke za odgovor. U demonstraciji promijenite smjer i broj putnika. Prikazani polazak je primjer i ne stvara rezervaciju.",
    demo: "Isprobajte pretragu prijevoza",
    service: "tool", action: "Želim sličnu aplikaciju", link: "Web aplikacije po mjeri",
  },
} as const;

export function studyMetadata(name: StudyName): Metadata {
  const { title, lead: description } = studies[name];
  const url = studyPaths[name];
  const project = publishedProjects.find(item => item.name === name)!;
  return { title: title + " | deweb", description, alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", locale: "hr_HR", siteName: "deweb",
      images: [{ url: project.image, alt: project.alt }] } };
}

export function StudyPage({ name }: { name: StudyName }) {
  const project = publishedProjects.find(item => item.name === name)!;
  const copy = studies[name];
  return <main className="studio detail-page" id="sadrzaj">
    <header className="dark-band">
      <div className="frame detail-hero">
        <div><a className="kicker" href="/#radovi">Projekti studija · {project.type}</a><h1>{name}<span>.</span></h1></div>
        <div><p>{copy.lead}</p><a className="button" href="#primjer">{copy.demo} <Icon name="down" /></a></div>
      </div>
    </header>
    <div className="feature-case"><div className="frame case-cover">
      <Image src={project.image} width={1120} height={573} unoptimized alt={project.alt} loading="eager" />
    </div></div>
    <section className="frame section split-section">
      <h2>{copy.question}</h2>
      <dl className="scope-list">{copy.steps.map(([title,text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
    </section>
    <section className="frame" aria-labelledby="primjer">
      <div className="split-section case-result">
        <h2 id="primjer" tabIndex={-1}>Rezultat</h2>
        <div className="body-copy"><p>{copy.result}</p>
          <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">{project.domain} <Icon name="up-right" /><span className="sr-only"> (nova kartica)</span></a>
        </div>
      </div>
      <div className="work-stage">{name === "MOIRA" ? <Collection /> : <Travel />}</div>
    </section>
    <section className="frame section split-section">
      <h2>Imate sličan projekt?</h2>
      <div className="hero-actions"><a className="button" href={projectSelectionHref(copy.service)}>{copy.action} <Icon name="up-right" /></a>
        <a className="text-link" href={servicePaths[copy.service]}>{copy.link} <Icon name="right" /></a></div>
    </section>
  </main>;
}
