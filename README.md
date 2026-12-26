# Favole dal Mondo – Esplora l'Europa

App di geografia per bambini di 5-7 anni, compagna dei libri da colorare "Favole dal Mondo".
Sito statico: HTML, CSS e JavaScript, senza installazione né server.

## Provarla
Apri `index.html` con un doppio clic.

## Pubblicarla su GitHub Pages
1. Crea un repository e carica **il contenuto** di questa cartella (`index.html` deve stare nella radice, insieme a `.nojekyll`).
2. *Settings → Pages → Deploy from a branch*, ramo `main`, cartella `/ (root)`.
3. Dopo qualche minuto il sito è su `https://NOMEUTENTE.github.io/NOMEREPO/`.

## Modificare i contenuti: `js/dati.js`

**Link Amazon.** Nel paese, sostituisci `linkLibri: "#"` con il link completo (`https://...`). Prima di uscire dall'app compare "Chiama un adulto!".

**Codici timbro.** Maiuscole, spazi e trattini non contano.
- `codici: ["ITALIA2026"]` del paese sblocca tutti e 3 i timbri;
- `codici: ["GATTO7"]` dentro una favola sblocca solo quel timbro.
- Per passare ai codici per favola, riempi quelli delle favole e svuota quello del paese (`codici: []`).

I codici sono un gioco, non una protezione: chi apre i file del sito può leggerli.

**Attivare un paese in arrivo.** Svezia, Svizzera, Grecia, Spagna, Norvegia, Irlanda e Paesi Bassi hanno già la sagoma sulla mappa.
Copia la scheda di un paese attivo, cambia i testi, metti `attivo: true` e tieni lo stesso `id`. Giochi e passaporto si aggiornano da soli.
Quando compili `geo` usa latitudine e longitudine del centro del paese.
Le bandiere sono tracciati SVG in un rettangolo 60 × 40.

**Disegni.** Copertine, animali e simboli stanno in `js/disegni.js`; in `dati.js` si richiamano per nome.

**Nuovi continenti.** In `dati.js` c'è l'elenco `CONTINENTI` e ogni paese ha il campo `continente`. Serve una mappa `window.MAPPE.<nome>` come quella in `js/mappa-europa.js` (si genera con `strumenti/genera-mappa.mjs`), da caricare in `index.html`.
Oggi l'app mostra il primo continente attivo: per averne più di uno insieme va aggiunto un selettore in `js/app.js`.

## Privacy
Nessun account, pubblicità, statistica o cookie. Timbri, colori e stelle restano nel `localStorage` del browser: cambiando dispositivo, o cancellando i dati del browser, si riparte da zero ("Svuota il passaporto" fa lo stesso).
I font sono nel progetto. La voce è quella del dispositivo: l'app preferisce le voci installate, ma alcuni browser ne offrono anche di online.

## Crediti
Sagome: Natural Earth (pubblico dominio). Font: Andika e Grandstander, SIL Open Font License (licenze in `fonts/`).
