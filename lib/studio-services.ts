import type { servicePaths } from "./studio-paths";

export type Service = keyof typeof servicePaths;

type ServiceCopy = {
  title: string;
  heading: string;
  description: string;
  lead: string;
  scope: string;
  steps: [string, string][];
  prompt: string;
  action: string;
};

export const services: Record<Service, ServiceCopy> = {
  shop: {
    title: "Izrada webshopa i redizajn WooCommerce trgovina",
    heading: "Izrada webshopa",
    description: "Pokrenite webshop ili obnovite postojeću WooCommerce trgovinu. Pogledajte primjer MOIRA-e i izračunajte cijenu prema svom katalogu.",
    lead: "Kupac na mobitelu treba vidjeti detalje proizvoda, pronaći svoju varijantu i znati koliko ga košta dostava prije nego što plati.",
    scope: "Što vaša trgovina treba?",
    steps: [
      ["Prvi webshop", "Od jednog stvarnog proizvoda krećemo kroz kategorije, fotografije i varijante. Postavljamo košaricu, dogovoreni način plaćanja i pravila dostave te prolazimo probnu narudžbu."],
      ["Redizajn na postojećem sustavu", "Ako katalog i obrada narudžbi dobro rade, provjeravamo možemo li ih zadržati. Na primjeru jedne kategorije pokazujemo kako bi izgledali pregled i kupnja na mobitelu."],
      ["Preseljenje trgovine", "Provjeravamo izvoz proizvoda i varijanti, dogovaramo što prenosimo i povezujemo stare adrese s novima. Povijest narudžbi i veze s blagajnom procjenjujemo zasebno."],
    ],
    prompt: "Pošaljite poveznicu na postojeću trgovinu ili napišite koliko proizvoda planirate prodavati i kako ih dostavljate.",
    action: "Želim ponudu za webshop",
  },
  web: {
    title: "Izrada web stranica za tvrtke i obrte | Paketi i cijene",
    heading: "Izrada web stranica",
    description: "Usporedite cijene i sadržaj paketa za jednu web stranicu ili poslovni web s više stranica. Odaberite paket i pošaljite upit.",
    lead: "Kad kupac dođe na vaš web, treba brzo prepoznati uslugu koja mu odgovara, vidjeti primjer rada i znati kako zatražiti ponudu.",
    scope: "Jedna stranica ili više njih?",
    steps: [
      ["Jedna jasna ponuda", "Za obrt s nekoliko povezanih usluga često je dovoljan jedan pregledan slijed. Predstavimo uslugu, pokažemo radove i omogućimo poziv ili slanje upita."],
      ["Različite potrebe kupaca", "Ako se kupci za pojedine usluge raspituju o različitim stvarima, svaka zaslužuje svoju stranicu s primjerom rada i odgovarajućim obrascem."],
      ["Što pripremiti", "Za prvi nacrt korisni su popis usluga, fotografije i pitanja koja dobivate telefonom. Prije objave provjeravamo čitljivost na mobitelu i prolazi li upit do vašeg pretinca."],
    ],
    prompt: "Napišite čime se bavite i što bi posjetitelj trebao napraviti na vašoj stranici. Ako već imate web, dodajte poveznicu.",
    action: "Želim web stranicu",
  },
  tool: {
    title: "Razvoj web aplikacija po mjeri i SaaS proizvoda",
    heading: "Web aplikacije po mjeri",
    description: "Od upravljanja upitima do SaaS proizvoda za više timova. Pogledajte kako smo u aplikaciji idesh povezali putnika i prijevoznika.",
    lead: "Kad je jedan upit u pretincu, drugi u tablici, a rok u nečijem kalendaru, teško je znati tko je na redu. Aplikacija okuplja posao na jednom mjestu.",
    scope: "Što ulazi u prvu verziju?",
    steps: [
      ["Jedan posao od početka do kraja", "Uzmimo obradu narudžbe. Kupac šalje zahtjev, djelatnik provjerava podatke, a voditelj vidi što čeka odluku. Prvo isprobavate upravo taj put."],
      ["Pristup prema ulozi", "Dogovaramo tko smije vidjeti, promijeniti i potvrditi podatke. Za SaaS proizvod posebno planiramo kako odvojiti podatke različitih tvrtki."],
      ["Veze s postojećim alatima", "Provjeravamo kako danas unosite podatke i što vaš softver omogućuje. Cijena ovisi o broju korisničkih uloga, prijenosu podataka i potrebnim integracijama."],
    ],
    prompt: "Opišite jedan zadatak koji danas vodite ručno. Tko ga započinje, kome ga predaje i kako znate da je završen?",
    action: "Razgovarajmo o aplikaciji",
  },
  automation: {
    title: "AI automatizacija poslovanja i obrada upita",
    heading: "Automatizacija poslovanja",
    description: "Isprobajte kako AI iz poruke kupca priprema nacrt ponude za ljudsku provjeru. Povezujemo e-poštu i poslovne sustave.",
    lead: "Kupac pošalje upit e-poštom. Umjesto ponovnog upisivanja artikala i količina, vaš tim dobiva pripremljen nacrt koji može provjeriti i ispraviti.",
    scope: "Gdje uključiti AI?",
    steps: [
      ["Čitanje različitih poruka", "Kupci isti zahtjev opisuju na različite načine. AI može izdvojiti proizvod i količinu, a nedostatak ključnog podatka označiti za provjeru."],
      ["Izračun prema vašim pravilima", "Cijene uzimamo iz dogovorenog cjenika. Popusti, količine i izračuni slijede vaša pravila. Prije povezivanja provjeravamo što sustav dopušta čitati i upisivati."],
      ["Odluka prije slanja", "U primjeru ispod možete promijeniti količinu i provjeriti iznos. U stvarnom radu unaprijed odredimo tko mora odobriti ponudu i što se događa ako nedostaju podaci."],
    ],
    prompt: "Napišite koji se korak najčešće ponavlja i koje programe koristite. Za prvi razgovor dovoljan je opis bez podataka kupaca.",
    action: "Želim automatizirati proces",
  },
  video: {
    title: "Izrada video oglasa za Reels, TikTok i YouTube Shorts",
    heading: "Video oglasi za društvene mreže",
    description: "Od ideje i scenarija do montaže za Reels, TikTok i YouTube Shorts. Pogledajte promotivni video studija i dogovorite svoj oglas.",
    lead: "Što kupac treba zapamtiti nakon nekoliko sekundi? Iz te jedne poruke razvijamo scenarij, ritam kadrova i završni poziv na akciju.",
    scope: "Od proizvoda do oglasa",
    steps: [
      ["Prvi kadar", "Za trgovinu odjećom to može biti krupni plan veza. Za aplikaciju to može biti trenutak u kojem korisnik pronalazi prijevoz. Biramo detalj koji objašnjava zašto bi netko nastavio gledati."],
      ["Montaža i tekst", "Pregledavamo dostupne snimke i fotografije te dogovaramo što još treba izraditi. Poruku provjeravamo i bez zvuka, s tekstom koji se može pročitati na telefonu."],
      ["Verzije za objavu", "Dogovaramo trajanje, omjer kadra i broj verzija za Reels, TikTok ili Shorts. Na cijenu utječu potrebni novi materijali, animacija i broj različitih montaža."],
    ],
    prompt: "Pošaljite poveznicu na proizvod ili uslugu, gdje želite objaviti oglas i koje materijale već imate.",
    action: "Želim reklamni video",
  },
  consulting: {
    title: "Poslovno savjetovanje za digitalizaciju procesa",
    heading: "Poslovno savjetovanje",
    description: "Prije ulaganja u novi softver provjerite što se može pojednostaviti postojećim alatima i koji korak vrijedi prvi promijeniti.",
    lead: "Kad upiti čekaju odgovor, uzrok može biti obrazac, nejasna podjela posla ili ručno prepisivanje. Pratimo jedan upit od primitka do odgovora.",
    scope: "Što prvo promijeniti?",
    steps: [
      ["Pregled stvarnog primjera", "Pratimo tko zaprima upit, gdje se bilježe podaci i na kojem se koraku čeka. Dovoljno je opisati postupak bez imena i povjerljivih podataka."],
      ["Usporedba mogućnosti", "Razmatramo može li se korak ukloniti, može li pomoći drukčija postavka alata ili treba povezati sustave. Za svaku opciju navodimo što se mijenja za tim."],
      ["Prvi provjerljiv korak", "Dogovaramo mali pokus, primjerice dodjelu svakog upita konkretnoj osobi. Učinak možemo provjeriti brojem upita bez odgovora prije i poslije promjene."],
    ],
    prompt: "Opišite gdje posao zastane, tko je uključen i što ste već pokušali.",
    action: "Dogovorimo savjetovanje",
  },
  maintenance: {
    title: "Održavanje web stranica i WordPress podrška",
    heading: "Održavanje web stranica",
    description: "Dogovorite jednokratnu doradu ili redovito održavanje weba. Provjeravamo WordPress dodatke, kontaktne obrasce i rad stranice nakon izmjena.",
    lead: "Ako nakon nadogradnje prestanu stizati upiti, važno je utvrditi gdje poruka zapinje. Prvo provjeravamo problem pa dogovaramo opseg popravka.",
    scope: "Kakva vam podrška treba?",
    steps: [
      ["Jednokratni popravak", "Pošaljite adresu stranice i opišite što se dogodilo. Odvojeno provjeravamo ponašanje obrasca, predaju poruke i eventualnu pogrešku pri isporuci."],
      ["Održavanje WordPressa", "Prema dogovoru pregledavamo dodatke i verzije. Prije izmjena osiguravamo mogućnost povratka te provjeravamo radi li ključni dio stranice nakon nadogradnje."],
      ["Redovite izmjene", "Učestalost podrške i uređivanje sadržaja dogovaramo zasebno. Za ponudu je bitno koliko često mijenjate sadržaj i ovisi li prodaja o radu webshopa."],
    ],
    prompt: "Dodajte adresu weba i opis poteškoće. Lozinke i pristupne podatke nemojte slati kroz obrazac.",
    action: "Zatražite podršku za web",
  },
};
