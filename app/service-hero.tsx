import { Icon } from "./ui-icon";
import { Film } from "./studio-film";
import { ServiceMap } from "./service-map";

export function ServiceHero() {
  return (
    <>
      <div className="lead-text frame">
        <h1 id="hero-title">Privlačimo kupce.<br />Povezujemo sustave.<br /><span>Štedimo vrijeme.</span></h1>
        <p className="intro">deweb je kreativno-tehnološki studio za web stranice, aplikacije, reklamne videe i AI automatizaciju poslovanja.</p>
        <a className="button talk" href="#kontakt">Razgovarajmo o projektu <Icon name="up-right" /></a>
      </div>
      <div className="service-flow">
        <ServiceMap />
        <div className="studio-index frame">
          <a href="#radovi"><Icon name="down" /> Istražite radove</a>
          <Film />
        </div>
      </div>
    </>
  );
}
