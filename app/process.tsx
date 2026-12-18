"use client";

import { useState } from "react";
import { Icon } from "./ui-icon";
import { StudioMark } from "./studio-mark";

const captions = ["Cilj naslovnice", "Raspored sadržaja", "Interaktivni prototip", "Gotova naslovnica"];

function Wave({ active }: { active: number }) {
  return <svg className="process-wave" viewBox="0 0 400 70" fill="none" aria-hidden="true">
    {Array.from({length: 17}, (_, i) =>
      <path key={i} d={`M0 ${12+i*2.7} Q70 ${i*1.1} 120 33 T250 38 T400 ${18+i*2}`} stroke="currentColor" opacity={0.22 + i/28} strokeWidth=".7" />)}
    {[40,134,247,360].map((x,i) => <circle key={x} cx={x} cy={[22,41,40,22][i]} r={i===active ? 7 : 4} fill={i === active ? "white" : "currentColor"} stroke="currentColor" strokeWidth="2"/>)}
  </svg>;
}

export function Process({ stages }: { stages: string[][] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="timeline">
      <figure>
        <figcaption className="sample-label">deweb.hr <span>{captions[active]}</span></figcaption>
        <div key={active} className={"story story-" + active}>
          {active === 0 && <p>Kako posjetitelju pomoći da odabere uslugu i započne razgovor?</p>}
          {active === 1 && <div className="sketch"><span>Poruka studija</span><span>Poslovni upit</span><span>Četiri usluge</span></div>}
          {active >= 2 && <><StudioMark /><p>Privlačimo kupce.<br/>Povezujemo sustave.<br/><span>Štedimo vrijeme.</span></p>
            {active === 2 ? <span>Odabir usluge → Upit</span> : <a href="#vrh">Pogledajte naslovnicu <Icon name="up-right"/></a>}</>}
        </div>
        <Wave active={active} />
      </figure>
      <ol>
        {stages.map(([heading, copy], i) => <li key={heading}>
          <button type="button" aria-expanded={active === i} aria-controls={"step-" + i} onClick={() => setActive(i)}>
            <span>0{i + 1}</span>{heading}<Icon name="right" />
          </button>
          <p id={"step-" + i} hidden={i !== active}>{copy}</p>
        </li>)}
      </ol>
    </div>
  );
}
