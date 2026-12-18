"use client";

import { useState } from "react";
import { Icon } from "./ui-icon";

export function Collection() {
  const [detail, setDetail] = useState(false);
  const [size, setSize] = useState("M");
  return <div className="collection">
    <button className="fabric" type="button" aria-label={detail ? "Cijela fotografija crvene haljine" : "Povećajte vez na crvenoj haljini"} onClick={() => setDetail(!detail)} aria-pressed={detail}>
      <span>{detail ? "Cijela fotografija" : "Povećajte vez"} <Icon name={detail ? "zoom-out" : "zoom-in"} /></span>
    </button>
    <div className="fitting">
      <small>Demo odabira proizvoda</small>
      <p className="dress-title">Haljina s vezom</p>
      <fieldset>
        <legend>Odaberite veličinu</legend>
        <div className="sizes">
          {["S", "M", "L", "XL"].map(option =>
            <label key={option}>
              <input type="radio" name="dress-size" value={option} checked={size === option} onChange={() => setSize(option)} />
              {option}
            </label>)}
        </div>
      </fieldset>
      <output><Icon name="verified" /> Crvena haljina · veličina {size}</output>
    </div>
  </div>;
}

export function Travel() {
  const [reverse, setReverse] = useState(false);
  const [count, setCount] = useState("1");
  const [found, setFound] = useState(false);
  const route = reverse ? "Beč → Zagreb" : "Zagreb → Beč";
  return <div className="travel example">
    <div className="phone">
      <small>idesh · Demo pretrage</small>
      <p>Pronađite prijevoz</p>
      <button className="route-choice" type="button" onClick={() => {setReverse(!reverse); setFound(false);}} aria-label={"Obrni smjer, " + route}>{route}<Icon name="swap" /></button>
      <label>Putnici<select value={count} onChange={event => {setCount(event.target.value); setFound(false);}}>
        {[1,2,3,4].map(n => <option key={n}>{n}</option>)}
      </select></label>
      <button className="search-trip" type="button" onClick={() => setFound(!found)}>{found ? "Nova pretraga" : "Pronađi prijevoz"}</button>
      <div role="status">{found ? <><b>Primjer polaska u 08:30</b><br/>{route} · {count} {count === "1" ? "mjesto" : "mjesta"}</> : "Zamijenite smjer i odaberite broj putnika."}</div>
    </div>
  </div>;
}

const listings = [
  ["Prodajem", "Gradski bicikl", "80 €", <path key="bike" d="M43 69a17 17 0 1 1-34 0 17 17 0 1 1 34 0m70 0a17 17 0 1 1-34 0 17 17 0 1 1 34 0M26 69l19-30h36L59 69H26m33 0L40 28m-8 0h16m48 41L75 18h15"/>],
  ["Poklanjam", "Stolna lampa", "Besplatno", <path key="lamp" d="M43 14h34l15 38H28Zm17 38v30M39 86q21-12 42 0Zm37-34v14"/>],
  ["Tražim", "Gramofon", "Po dogovoru", <path key="player" d="M10 12h100v76H10zM77 50a28 28 0 1 1-56 0 28 28 0 1 1 56 0M56 50a7 7 0 1 1-14 0 7 7 0 1 1 14 0m39-24v34L83 72"/>],
] as const;

export function Market() {
  const [index, setIndex] = useState(0);
  const [kind, title, price, drawing] = listings[index];
  return <div className="market example">
    <div className="market-desk">
      <small>Buvljak · Demo oglasi</small>
      <p>U vašoj blizini</p>
      <div role="group" aria-label="Vrsta oglasa">
        {listings.map(([label], i) => <button key={label} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{label}</button>)}
      </div>
      <div className="listing" role="status">
        <svg aria-hidden="true" viewBox="0 0 120 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">{drawing}</svg>
        <div><small>{kind}</small><b>{title}</b>{price}</div>
      </div>
      <span>Nova Gradiška i okolica</span>
    </div>
  </div>;
}
