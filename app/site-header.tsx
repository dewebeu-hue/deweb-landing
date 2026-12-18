import { StudioMark } from "./studio-mark";
import Image from "next/image";
import { MobileMenu } from "./mobile-menu";
import { Icon } from "./ui-icon";

const links = [
  ["Radovi", "/#radovi"],
  ["Usluge", "/#usluge"],
  ["Kreativni studio", "/#studio"],
  ["Proces", "/#proces"],
  ["Alati", "/alati"],
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="skip" href="#sadrzaj">Preskočite na sadržaj</a>
      <div className="frame masthead">
        <a href="/" className="brand" aria-label="deweb — naslovnica">
          <StudioMark />
          <Image src="/deweb-logo.svg" alt="deweb" width={128} height={30} priority />
        </a>
        <nav className="desktop-nav" aria-label="Glavna navigacija">
          {links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <a href="/#kontakt" className="button header-cta">Poslovni upit <Icon name="up-right" /></a>
          <MobileMenu links={[...links, ["Poslovni upit", "/#kontakt"]]} />
        </div>
      </div>
    </header>
  );
}
