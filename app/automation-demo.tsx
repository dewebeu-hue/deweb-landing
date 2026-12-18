"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Icon } from "./ui-icon";
import { ProjectLink } from "./project-link";

const stages = ["Dolazna poruka", "AI prepoznaje podatke", "Nacrt ponude", "Vaša potvrda", "Simulacija je završena"];
const actions = ["Pokrenite primjer", "Izradi nacrt", "Provjeri ponudu", "Potvrdi i simuliraj slanje"];

export function AutomationDemo() {
  const heading = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const [quantity, setQuantity] = useState(20);
  const focusHeading = useRef(false);
  useLayoutEffect(() => {
    if (focusHeading.current) heading.current?.focus({ preventScroll: true });
    focusHeading.current = false;
  }, [step]);

  const go = (next: number) => {
    if (next === 0) setQuantity(20);
    focusHeading.current = next === 0 || next === 4 || next === 2;
    setStep(next);
  };
  return <section id="primjer-automatizacije" className="frame section automation-demo" aria-labelledby="demo-heading">
    <div>
      <p className="kicker">AI i automatizacija</p>
      <h2 id="demo-heading">Od e-pošte do ponude.</h2>
      <p className="lede">Isprobajte kako bi vaš tim mogao obraditi upit bez prepisivanja. Vi provjeravate iznos i odlučujete o slanju.</p>
      <ProjectLink className="text-link" type="automation">Želim automatizirati svoj proces <Icon name="up-right" /></ProjectLink>
    </div>
    <div className="sample">
      <div className="sample-label">Demonstracija <span>0{step+1} / 05</span></div>
      <div className="sample-progress" aria-hidden="true">{stages.map((s,i) => <i key={s} data-on={step >= i} />)}</div>
      <div aria-live="polite" aria-atomic="true">
        <h3 ref={heading} tabIndex={-1}>{step === 4 && <Icon name="verified" />}{stages[step]}</h3>
        <div className="sample-content" key={step}>
          {step === 0 && <p>„Dobar dan, molim ponudu za 20 platnenih torbi s logotipom. Preuzeli bismo ih u vašoj poslovnici. Hvala, Ana.”</p>}
          {step === 1 && <dl><dt>Proizvod</dt><dd>Platnena torba s logotipom</dd><dt>Količina</dt><dd>20 komada</dd><dt>Preuzimanje</dt><dd>U poslovnici</dd></dl>}
          {step === 2 && <><p>Platnena torba s logotipom · 8 € po komadu</p>
            <label>Količina <select value={quantity} onChange={e => setQuantity(Number(e.target.value))}>
              {[10,20,30].map(q => <option key={q}>{q}</option>)}</select></label>
            <strong>Ukupno {8 * quantity} €</strong></>}
          {step === 3 && <p>„Poštovana Ana, cijena za {quantity} platnenih torbi s logotipom iznosi {8 * quantity} €. Torbe možete preuzeti u poslovnici.”</p>}
          {step === 4 && <p>Odobrili ste ponudu za {quantity} torbi u iznosu od {8 * quantity} €. U stvarnom sustavu kupac bi sada primio vašu ponudu.</p>}
        </div>
      </div>
      <div className="sample-controls">
        {step === 4 ? <>
          <ProjectLink type="automation" className="button">Želim ovakvu automatizaciju <Icon name="up-right" /></ProjectLink>
          <button type="button" className="text-link" onClick={() => go(0)}><Icon name="replay" /> Ponovi primjer</button>
        </> : <>
          <button type="button" className="button" onClick={() => go(step + 1)}>{actions[step]} <Icon name={step === 3 ? "verified" : "right"} /></button>
          {step > 0 && <button type="button" className="text-link" onClick={() => go(step - 1)}><Icon name="left" /> Natrag</button>}
        </>}
      </div>
      <p>Ogledni podaci. Poruke se ne šalju.</p>
    </div>
  </section>;
}
