/* =====================================================================
   DATI DELL'APP: qui si aggiungono paesi, favole, codici e link.
   Le istruzioni passo per passo sono nel file README.md
   ===================================================================== */

/* Colori della tavolozza (bandiere e mappa). */
window.COLORI = {
  verde:     { nome: "verde",     hex: "#1fa35a" },
  bianco:    { nome: "bianco",    hex: "#ffffff" },
  rosso:     { nome: "rosso",     hex: "#dc2f3c" },
  blu:       { nome: "blu",       hex: "#2450b2" },
  giallo:    { nome: "giallo",    hex: "#ffcf26" },
  nero:      { nome: "nero",      hex: "#23232b" },
  arancione: { nome: "arancione", hex: "#ff8b3d" },
  rosa:      { nome: "rosa",      hex: "#ff9ec4" },
  celeste:   { nome: "celeste",   hex: "#6cc6f2" },
  viola:     { nome: "viola",     hex: "#9465d6" }
};

/* Continenti: "attivo: false" = compare come "In arrivo".
   "mappa" e' la chiave dentro window.MAPPE (file js/mappa-....js). */
window.CONTINENTI = [
  { id: "europa",  nome: "Europa",  attivo: true,  mappa: "europa", passaporto: "Passaporto Europeo" },
  { id: "america", nome: "America", attivo: false },
  { id: "africa",  nome: "Africa",  attivo: false },
  { id: "asia",    nome: "Asia",    attivo: false }
];

/* CODICI TIMBRO
   - paese.codici   : ogni codice sblocca TUTTI e 3 i timbri del paese
   - favola.codici  : ogni codice sblocca SOLO il timbro di quella favola
   Maiuscole, spazi e trattini non contano: "italia 2026" = "ITALIA2026".

   LINK AI LIBRI
   - linkLibri: "#" e' un segnaposto. Incolla qui il link Amazon del libro.

   nomi:       il = "l'Italia", a = "all'Italia", di = "dell'Italia"
   geo:        latitudine e longitudine del centro (servono ai giochi)
   etichetta:  posizione del nome sulla mappa [x, y]
   bandiera:   aree da colorare, disegnate in un rettangolo 60 x 40        */
window.PAESI = [
  {
    id: "italia", continente: "europa", attivo: true,
    nome: "Italia", nomi: { il: "l'Italia", a: "all'Italia", di: "dell'Italia" },
    colore: "#58c987", geo: { lat: 42.8, lon: 12.5 }, etichetta: [610, 700],
    capitale: "Roma",
    saluto: { testo: "Ciao!", lingua: "it-IT", nomeLingua: "italiano", siLegge: "ciao" },
    doveSiamo: "L'Italia è nel sud dell'Europa. Ha la forma di uno stivale!",
    mare: "Il mare è quasi tutto intorno: è il Mar Mediterraneo.",
    monti: "In alto ci sono le Alpi. Nel mezzo ci sono gli Appennini.",
    guide: [ { nome: "Nino", chi: "il riccio", disegno: "riccio" }, { nome: "Lina", chi: "la volpe", disegno: "volpe" } ],
    simboli: [ { nome: "Stivale", disegno: "stivale" }, { nome: "Colosseo", disegno: "colosseo" }, { nome: "Pizza", disegno: "pizza" }, { nome: "Limoni", disegno: "limoni" } ],
    bandiera: [
      { id: "sinistra", nome: "striscia a sinistra", colore: "verde",  d: "M0 0H20V40H0Z" },
      { id: "centro",   nome: "striscia al centro",  colore: "bianco", d: "M20 0H40V40H20Z" },
      { id: "destra",   nome: "striscia a destra",   colore: "rosso",  d: "M40 0H60V40H40Z" }
    ],
    favole: [
      { titolo: "Il Gatto con gli stivali", copertina: "gatto",       codici: [] },
      { titolo: "Cenerentola napoletana",   copertina: "cenerentola", codici: [] },
      { titolo: "Giufà",                    copertina: "giufa",       codici: [] }
    ],
    codici: ["ITALIA2026"], linkLibri: "#"
  },
  {
    id: "francia", continente: "europa", attivo: true,
    nome: "Francia", nomi: { il: "la Francia", a: "alla Francia", di: "della Francia" },
    colore: "#7fa8ff", geo: { lat: 47.0, lon: 2.4 }, etichetta: [322, 620],
    capitale: "Parigi",
    saluto: { testo: "Bonjour!", lingua: "fr-FR", nomeLingua: "francese", siLegge: "bonjùr" },
    doveSiamo: "La Francia è nell'ovest dell'Europa. È vicina all'Italia!",
    mare: "Tocca l'Oceano Atlantico e il Mar Mediterraneo.",
    monti: "Ha le Alpi e i Pirenei. Il Monte Bianco è altissimo!",
    guide: [ { nome: "Milo", chi: "il coniglietto pasticcere", disegno: "coniglio" }, { nome: "Cloe", chi: "la civetta pittrice", disegno: "civetta" } ],
    simboli: [ { nome: "Torre Eiffel", disegno: "eiffel" }, { nome: "Lavanda", disegno: "lavanda" }, { nome: "Gallo", disegno: "gallo" } ],
    bandiera: [
      { id: "sinistra", nome: "striscia a sinistra", colore: "blu",    d: "M0 0H20V40H0Z" },
      { id: "centro",   nome: "striscia al centro",  colore: "bianco", d: "M20 0H40V40H20Z" },
      { id: "destra",   nome: "striscia a destra",   colore: "rosso",  d: "M40 0H60V40H40Z" }
    ],
    favole: [
      { titolo: "Cappuccetto Rosso",     copertina: "cappuccetto", codici: [] },
      { titolo: "La Bella e la Bestia",  copertina: "bella",       codici: [] },
      { titolo: "Pollicino",             copertina: "pollicino",   codici: [] }
    ],
    codici: ["FRANCIA2026"], linkLibri: "#"
  },
  {
    id: "germania", continente: "europa", attivo: true,
    nome: "Germania", nomi: { il: "la Germania", a: "alla Germania", di: "della Germania" },
    colore: "#ffd23f", geo: { lat: 51.1, lon: 10.4 }, etichetta: [530, 480],
    capitale: "Berlino",
    saluto: { testo: "Hallo!", lingua: "de-DE", nomeLingua: "tedesco", siLegge: "hàllo" },
    doveSiamo: "La Germania è nel centro dell'Europa. Ha tanti paesi vicini!",
    mare: "In alto tocca due mari freddi: il Mare del Nord e il Mar Baltico.",
    monti: "In basso ci sono le Alpi. Ci sono anche grandi foreste.",
    guide: [ { nome: "Otto", chi: "il tasso", disegno: "tasso" }, { nome: "Greta", chi: "la cerbiatta", disegno: "cerbiatta" } ],
    simboli: [ { nome: "Foresta", disegno: "foresta" }, { nome: "Abete", disegno: "abete" }, { nome: "Cervo", disegno: "cervo" } ],
    bandiera: [
      { id: "alto",   nome: "striscia in alto",   colore: "nero",   d: "M0 0H60V13.34H0Z" },
      { id: "centro", nome: "striscia al centro", colore: "rosso",  d: "M0 13.34H60V26.67H0Z" },
      { id: "basso",  nome: "striscia in basso",  colore: "giallo", d: "M0 26.67H60V40H0Z" }
    ],
    favole: [
      { titolo: "Biancaneve",            copertina: "biancaneve", codici: [] },
      { titolo: "Hansel e Gretel",       copertina: "hansel",     codici: [] },
      { titolo: "I Musicanti di Brema",  copertina: "musicanti",  codici: [] }
    ],
    codici: ["GERMANIA2026"], linkLibri: "#"
  },
  {
    id: "regno-unito", continente: "europa", attivo: true,
    nome: "Regno Unito", nomi: { il: "il Regno Unito", a: "al Regno Unito", di: "del Regno Unito" },
    colore: "#ff8178", geo: { lat: 53.0, lon: -1.5 }, etichetta: [290, 192],
    capitale: "Londra",
    saluto: { testo: "Hello!", lingua: "en-GB", nomeLingua: "inglese", siLegge: "hellóu" },
    doveSiamo: "Il Regno Unito è nel nord-ovest dell'Europa. È fatto di isole!",
    mare: "Il mare è quasi tutto intorno. Ci si arriva in nave, in aereo o in treno sotto il mare!",
    monti: "Le montagne più alte sono in Scozia, nel nord.",
    guide: [ { nome: "Toby", chi: "il corgi", disegno: "corgi" }, { nome: "Hazel", chi: "la scoiattolina", disegno: "scoiattolo" } ],
    simboli: [ { nome: "Big Ben", disegno: "bigben" }, { nome: "Autobus rosso", disegno: "autobus" }, { nome: "Volpe", disegno: "volpe" } ],
    // Union Jack semplificata: le aree si sovrappongono nell'ordine scritto qui
    bandiera: [
      { id: "sfondo",  nome: "sfondo",             colore: "blu",    d: "M0 0H60V40H0Z" },
      { id: "x-larga", nome: "ics larga",          colore: "bianco", d: "M0 0H9L30 14L51 0H60V6L39 20L60 34V40H51L30 26L9 40H0V34L21 20L0 6Z" },
      { id: "x-fine",  nome: "ics sottile",        colore: "rosso",  d: "M0 0H3.6L30 17.6L56.4 0H60V2.4L33.6 20L60 37.6V40H56.4L30 22.4L3.6 40H0V37.6L26.4 20L0 2.4Z" },
      { id: "c-larga", nome: "croce larga",        colore: "bianco", d: "M22 0H38V12H60V28H38V40H22V28H0V12H22Z" },
      { id: "c-fine",  nome: "croce al centro",    colore: "rosso",  d: "M26 0H34V16H60V24H34V40H26V24H0V16H26Z" }
    ],
    favole: [
      { titolo: "I Tre Porcellini",           copertina: "porcellini", codici: [] },
      { titolo: "Jack e il fagiolo magico",   copertina: "jack",       codici: [] },
      { titolo: "Riccioli d'oro",             copertina: "riccioli",   codici: [] }
    ],
    codici: ["REGNOUN2026"], linkLibri: "#"
  },
  {
    id: "danimarca", continente: "europa", attivo: true,
    nome: "Danimarca", nomi: { il: "la Danimarca", a: "alla Danimarca", di: "della Danimarca" },
    colore: "#ff9f50", geo: { lat: 56.0, lon: 9.5 }, etichetta: [385, 275],
    capitale: "Copenaghen",
    saluto: { testo: "Hej!", lingua: "da-DK", nomeLingua: "danese", siLegge: "hai" },
    doveSiamo: "La Danimarca è nel nord dell'Europa, sopra la Germania.",
    mare: "Il mare è sempre vicino. Ci sono tantissime isole!",
    monti: "Non ci sono montagne alte: solo prati e colline basse.",
    guide: [ { nome: "Maja", chi: "la foca", disegno: "foca" }, { nome: "Pelle", chi: "il gabbiano", disegno: "gabbiano" } ],
    simboli: [ { nome: "Mare", disegno: "mare" }, { nome: "Conchiglie", disegno: "conchiglia" }, { nome: "Cigno", disegno: "cigno" } ],
    bandiera: [
      { id: "sfondo", nome: "sfondo", colore: "rosso",  d: "M0 0H60V40H0Z" },
      { id: "croce",  nome: "croce",  colore: "bianco", d: "M18 0H26V16H60V24H26V40H18V24H0V16H18Z" }
    ],
    favole: [
      { titolo: "La Sirenetta",             copertina: "sirenetta",   codici: [] },
      { titolo: "Il Brutto Anatroccolo",    copertina: "anatroccolo", codici: [] },
      { titolo: "Il Soldatino di Stagno",   copertina: "soldatino",   codici: [] }
    ],
    codici: ["DANIMARCA2026"], linkLibri: "#"
  },

  /* Paesi in arrivo: per attivarli basta completare la scheda come sopra. */
  { id: "svezia",      continente: "europa", attivo: false, nome: "Svezia",      nomi: { il: "la Svezia" },      etichetta: [612, 95] },
  { id: "svizzera",    continente: "europa", attivo: false, nome: "Svizzera",    nomi: { il: "la Svizzera" },    etichetta: [492, 604] },
  { id: "grecia",      continente: "europa", attivo: false, nome: "Grecia",      nomi: { il: "la Grecia" },      etichetta: [855, 800] },
  { id: "spagna",      continente: "europa", attivo: false, nome: "Spagna",      nomi: { il: "la Spagna" },      etichetta: [215, 775] },
  { id: "norvegia",    continente: "europa", attivo: false, nome: "Norvegia",    nomi: { il: "la Norvegia" },    etichetta: [480, 185] },
  { id: "irlanda",     continente: "europa", attivo: false, nome: "Irlanda",     nomi: { il: "l'Irlanda" },      etichetta: [150, 365] },
  { id: "paesi-bassi", continente: "europa", attivo: false, nome: "Paesi Bassi", nomi: { il: "i Paesi Bassi", plurale: true }, etichetta: [405, 418] }
];

/* Domande "mare o montagna" (il disegno sta in js/disegni.js). */
window.MARE_MONTI = [
  { nome: "la conchiglia",          disegno: "conchiglia", dove: "mare" },
  { nome: "la barca a vela",        disegno: "barca",      dove: "mare" },
  { nome: "il pesce",               disegno: "pesce",      dove: "mare" },
  { nome: "la stella marina",       disegno: "stellamarina", dove: "mare" },
  { nome: "la funivia",             disegno: "funivia",    dove: "montagna" },
  { nome: "la baita",               disegno: "baita",      dove: "montagna" },
  { nome: "gli sci",                disegno: "sci",        dove: "montagna" }
];
