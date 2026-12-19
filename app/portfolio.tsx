"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { publishedProjects } from "../lib/portfolio-projects";
import { studyPaths } from "../lib/studio-paths";
import { Collection, Market, Travel } from "./project-demos";
import { ProjectLink } from "./project-link";
import { Icon } from "./ui-icon";

const studies = {
  MOIRA: [
    "Kako kupcu pokazati detalje veza na haljini i olakšati odabir veličine?",
    "Zadržali smo postojeću WooCommerce trgovinu i promijenili način na koji kupac pregledava kolekciju.",
    "Kupac može pogledati vez izbliza i odabrati veličinu. U demonstraciji to možete isprobati na crvenoj haljini.",
  ],
  idesh: [
    "Putnik traži prijevoz za određeni datum i relaciju. Prijevozniku su za odgovor potrebni precizni podaci o putovanju.",
    "Odvojili smo pretragu putnika od rada prijevoznika s upitima.",
    "Putnik unosi polazište, odredište, datum i broj putnika te može poslati upit izravno prijevozniku.",
  ],
  Buvljak: [
    "Kako na jednom mjestu pronaći što netko u blizini prodaje, traži, mijenja ili poklanja?",
    "Oglase smo organizirali prema namjeri korisnika i ograničili pregled na lokalnu zajednicu.",
    "U javnoj beta verziji stanovnici Nove Gradiške i okolice mogu pregledati lokalnu ponudu i objaviti vlastiti oglas.",
  ],
};

const features = {
  MOIRA: [Collection, "Novi izgled trgovine uz zadržavanje postojećeg WooCommerce sustava.", "shop", "Želim sličan webshop"],
  idesh: [Travel, "Putnik šalje upit izravno prijevozniku, bez prijave.", "tool", "Želim sličnu aplikaciju"],
  Buvljak: [Market, "Prodaja, razmjena i poklanjanje unutar lokalne zajednice.", "tool", "Želim sličan oglasnik"],
} as const;

export function Portfolio() {
  const [index, setIndex] = useState(0);
  const study = useRef<HTMLDialogElement>(null);
  const project = publishedProjects[index];
  const [problem, approach, result] = studies[project.name];
  const [, , type, inquiry] = features[project.name];

  return (
    <section id="radovi" className="studio-work section" aria-labelledby="work-title">
      <div className="frame">
        <p className="kicker">Projekti studija</p>
        <h2 id="work-title">Odabrani radovi.</h2>
        <div className="work-stage">
          {publishedProjects.map((item, i) => {
            const [Demo, value] = features[item.name];
            return <article key={item.name} aria-labelledby={"work-" + i}>
              <Demo />
              <div className="work-caption">
                <div>
                  <h3 id={"work-" + i}>{item.name === "Buvljak" ? item.name :
                    <a className="study-link" href={studyPaths[item.name]}>{item.name}<span className="sr-only"> – studija slučaja</span><Icon name="right" /></a>
                  } <span>{item.type}</span></h3>
                  <p>{value}</p>
                </div>
                <button className="work-open text-link" aria-haspopup="dialog" type="button"
                  onClick={() => { setIndex(i); study.current?.showModal(); study.current?.scrollTo(0, 0); }}>
                  O projektu<span className="sr-only"> {item.name}</span><Icon name="up-right" />
                </button>
              </div>
            </article>;
          })}
        </div>
        <dialog ref={study} className="studio-dialog study" aria-labelledby="study-title" onClick={e => { if (e.target === e.currentTarget) study.current?.close(); }}>
          <div>
            <button className="round close" aria-label="Zatvorite studiju" onClick={() => study.current?.close()}><Icon name="close" /></button>
            <p className="kicker">Studija slučaja</p>
            <h2 id="study-title">{project.name}</h2>
            <Image className="study-proof" src={project.image} alt={project.alt} width={1120} height={573} unoptimized />
            <dl>{[problem, approach, project.summary, result].map((text, i) =>
              <div key={i}><dt>{["Problem", "Pristup", "Izvedba", "Rezultat"][i]}</dt><dd>{text}</dd></div>)}</dl>
            <ProjectLink type={type} className="button">{inquiry}<Icon name="up-right" /></ProjectLink>
            {project.name !== "Buvljak" && <a className="text-link study-site" href={studyPaths[project.name]}>Cijela studija projekta {project.name} <Icon name="right" /></a>}
            <a className="text-link study-site" href={project.href} target="_blank" rel="noopener noreferrer">{project.domain} <Icon name="up-right" /><span className="sr-only"> (nova kartica)</span></a>
          </div>
        </dialog>
      </div>
    </section>
  );
}
