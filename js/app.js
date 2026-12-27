/* Logica dell'app: schermate, passaporto, giochi. Nessun dato esce dal dispositivo. */
(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const D = window.DISEGNI, COL = window.COLORI;
  const continente = window.CONTINENTI.find(c => c.attivo);
  const mappa = window.MAPPE[continente.mappa];
  const paesi = window.PAESI.filter(p => p.continente === continente.id);
  const attivi = paesi.filter(p => p.attivo);
  const paese = id => paesi.find(p => p.id === id);
  const vista = $("#vista"), finestra = $("#finestra");
  const maiusc = s => s[0].toUpperCase() + s.slice(1);
  const mescola = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- memoria (solo in questo browser) ---------- */
  const CHIAVE = "favole-dal-mondo";
  const vuoto = () => ({ timbri: {}, bandiere: {}, mappa: {}, stelle: 0, maiuscolo: false, voce: true });
  let stato = vuoto();
  try { stato = Object.assign(vuoto(), JSON.parse(localStorage.getItem(CHIAVE)) || {}); } catch (e) { /* si gioca lo stesso, senza salvare */ }
  const salva = () => { try { localStorage.setItem(CHIAVE, JSON.stringify(stato)); } catch (e) { /* idem */ } };

  /* ---------- voce ---------- */
  const sintesi = window.speechSynthesis;
  if (sintesi) sintesi.getVoices(); // alcuni browser caricano le voci solo dopo la prima richiesta
  function parla(testo, lingua = "it-IT", scorta) {
    if (!sintesi) { avviso("Qui la voce non c'è. Leggiamo insieme!"); return; }
    const voci = sintesi.getVoices();
    const giuste = voci.filter(v => v.lang.replace("_", "-").toLowerCase().startsWith(lingua.slice(0, 2)));
    if (voci.length && !giuste.length && scorta) { testo = scorta; lingua = "it-IT"; } // manca la voce straniera: pronuncia scritta all'italiana
    const frase = new SpeechSynthesisUtterance(testo);
    frase.lang = lingua; frase.rate = .85;
    // meglio le voci installate sul dispositivo: funzionano anche senza rete
    const voce = giuste.find(v => v.localService && v.lang.replace("_", "-") === lingua) || giuste.find(v => v.localService) || giuste[0];
    if (voce && frase.lang.slice(0, 2) === voce.lang.slice(0, 2)) frase.voice = voce;
    sintesi.cancel(); sintesi.speak(frase);
  }
  const zitto = () => sintesi && sintesi.cancel();
  const parlaSeAcceso = t => { if (stato.voce && sintesi) parla(t); };
  const btnLeggi = (testo, etichetta = "Ascolta") => `<button type="button" class="tondo leggi" data-leggi="${testo.replace(/"/g, "&quot;")}" aria-label="${etichetta}">${D.icona.voce()}</button>`;

  /* ---------- avvisi, feste, finestre ---------- */
  let tAvviso;
  function avviso(testo) {
    const a = $("#avviso"); a.textContent = testo; a.classList.add("su");
    clearTimeout(tAvviso); tAvviso = setTimeout(() => a.classList.remove("su"), 3200);
  }
  function festa() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const f = document.createElement("div"); f.className = "festa"; f.setAttribute("aria-hidden", "true");
    f.innerHTML = Array.from({ length: 16 }, (_, i) => `<i style="left:${4 + i * 6}%;animation-delay:${(i * 7 % 10) / 14}s">${D.stella(true)}</i>`).join("");
    (finestra.open ? finestra : document.body).append(f); setTimeout(() => f.remove(), 2800);
  }
  function apri(html) {
    finestra.innerHTML = html + `<button type="button" class="tondo chiudi" data-chiudi aria-label="Chiudi">✕</button>`;
    if (!finestra.open) finestra.showModal();
  }
  finestra.addEventListener("click", e => { if (e.target === finestra || e.target.closest("[data-chiudi]")) finestra.close(); });

  /* ---------- mappa ---------- */
  /* opzioni: colori {id: hex} | nomi: mostra i nomi | evidenzia: [id] | tocca: ids toccabili */
  function disegnaMappa({ colori = {}, nomi = true, mini = false, evidenzia, tocca = paesi.map(p => p.id) } = {}) {
    const riempi = p => {
      if (evidenzia) return evidenzia.includes(p.id) ? (colori[p.id] || p.colore) : "#e6e9ee";
      return p.attivo ? (colori[p.id] || p.colore) : "#c9ced8";
    };
    const pezzi = paesi.filter(p => mappa.paesi[p.id]).map(p => {
      const t = tocca.includes(p.id) && !mini;
      const etichetta = p.nome + (p.attivo ? "" : ", in arrivo");
      return { p, svg: `<g class="paese ${(evidenzia ? evidenzia.includes(p.id) : p.attivo) ? "attivo" : "grigio"}" data-paese="${p.id}" ${t ? `role="button" tabindex="0" aria-label="${nomi ? etichetta : "Un paese da scoprire"}"` : ""}>
        <path class="presa" d="${mappa.paesi[p.id]}"/><path class="terra" d="${mappa.paesi[p.id]}" fill="${riempi(p)}"/></g>` };
    });
    const scritte = nomi ? paesi.map(p => {
      const [x, y] = p.etichetta;
      return `<text class="nome ${p.attivo ? "attivo" : "grigio"}" data-paese="${p.id}" x="${x}" y="${y}" aria-hidden="true">${p.nome}${p.attivo ? "" : `<tspan x="${x}" dy="1.05em" class="arrivo">In arrivo</tspan>`}</text>`;
    }).join("") : "";
    // prima i paesi grigi, poi quelli attivi: cosi' i contorni attivi restano sopra
    const ordine = [...pezzi.filter(z => !z.p.attivo), ...pezzi.filter(z => z.p.attivo)].map(z => z.svg).join("");
    const decori = mini ? "" : `
      <g class="onde">${[[60, 520], [70, 700], [330, 950], [660, 930], [400, 110], [330, 60], [40, 250]].map(([x, y]) => `<path d="M${x} ${y}q12-12 24 0t24 0 24 0"/>`).join("")}</g>
      <g transform="translate(45 560) scale(.95)">${D.grezzo.gruppo(D.grezzo.barca())}</g>
      <g transform="translate(470 905) scale(.8)">${D.grezzo.gruppo(D.grezzo.pesce())}</g>
      <g class="bussola" transform="translate(122 112) scale(.82)"><circle r="54"/><path d="M0-44L12 0 0 44-12 0z" fill="#fff"/><path d="M0-44L12 0H-12z" fill="#dc2f3c"/>
        <text y="-60">Nord</text><text y="88">Sud</text><text x="90" y="9">Est</text><text x="-98" y="9">Ovest</text></g>`;
    return `<svg class="mappa ${mini ? "mini" : ""}" viewBox="${mappa.viewBox}" ${mini ? 'aria-hidden="true"' : `role="group" aria-label="Mappa: ${continente.nome}"`}>
      <path class="sfondo" d="${mappa.sfondo}"/>${decori}${ordine}${scritte}</svg>`;
  }
  function ascoltaMappa(el, azione) {
    const svg = $("svg.mappa", el);
    const scegli = e => { const g = e.target.closest("[data-paese]"); if (g) { e.preventDefault(); azione(paese(g.dataset.paese), g); } };
    svg.addEventListener("click", scegli);
    svg.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") scegli(e); });
  }
  const inArrivo = p => `${maiusc(p.nomi.il)}: ${p.nomi.plurale ? "sono" : "è"} in arrivo!`;
  const coloriMappa = () => Object.fromEntries(Object.entries(stato.mappa).filter(([, c]) => COL[c]).map(([k, c]) => [k, COL[c].hex]));
  function apriPaese(p) { if (p.attivo) location.hash = "scheda-" + p.id; else { avviso(inArrivo(p)); parlaSeAcceso(inArrivo(p)); } }

  /* ---------- bandiere ---------- */
  const hexBandiera = (p, a) => COL[a.colore].hex;
  const bandiera = p => p.bandiera
    ? `<svg class="bandiera" viewBox="0 0 60 40" aria-hidden="true">${p.bandiera.map(a => `<path d="${a.d}" fill="${hexBandiera(p, a)}"/>`).join("")}</svg>`
    : `<svg class="bandiera" viewBox="0 0 60 40" aria-hidden="true"><path d="M0 0H60V40H0Z" fill="#d5dae3"/></svg>`;

  const tavolozza = (nomi, scelto) => `<div class="tavolozza" role="group" aria-label="Scegli il colore">${nomi.map(n =>
    `<button type="button" data-colore="${n}" aria-pressed="${n === scelto}" aria-label="${COL[n].nome}" style="--c:${COL[n].hex}"></button>`).join("")}</div>`;
  function ascoltaTavolozza(el, cambia) {
    $(".tavolozza", el).addEventListener("click", e => {
      const b = e.target.closest("[data-colore]"); if (!b) return;
      $$("[data-colore]", el).forEach(x => x.setAttribute("aria-pressed", x === b)); cambia(b.dataset.colore);
    });
  }

  /* ---------- timbri e codici ---------- */
  const chiaveTimbro = (p, i) => `${p.id}-${i + 1}`;
  const haTimbro = (p, i) => !!stato.timbri[chiaveTimbro(p, i)];
  const contaTimbri = () => attivi.reduce((n, p) => n + p.favole.filter((_, i) => haTimbro(p, i)).length, 0);
  const pulisci = s => s.toUpperCase().normalize("NFD").replace(/[^A-Z0-9]/g, "");

  /* Cerca un codice: restituisce { p, quali: [indici delle favole] } oppure null. */
  function cercaCodice(testo) {
    const k = pulisci(testo); if (!k) return null;
    for (const p of attivi) {
      if ((p.codici || []).some(c => pulisci(c) === k)) return { p, quali: p.favole.map((_, i) => i) };
      const i = p.favole.findIndex(f => (f.codici || []).some(c => pulisci(c) === k));
      if (i >= 0) return { p, quali: [i] };
    }
    return null;
  }
  const moduloCodice = id => `<form class="codice" id="${id}" autocomplete="off">
      <label for="${id}-campo">Scrivi il codice segreto del tuo libro</label>
      <div class="riga"><input id="${id}-campo" name="codice" type="text" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="done" maxlength="30">
      <button class="grande rosso" type="submit">Timbra!</button></div><p class="esito" role="status"></p></form>`;
  function ascoltaCodice(form, dopo) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const campo = form.elements.codice, esito = $(".esito", form), trovato = cercaCodice(campo.value);
      if (!pulisci(campo.value)) { esito.textContent = "Il codice è stampato nel tuo libro. Copialo qui!"; campo.focus(); return; }
      if (!trovato) { esito.textContent = "Quasi! Guarda bene il codice nel libro e riprova."; campo.select(); return; }
      const nuovi = trovato.quali.filter(i => !haTimbro(trovato.p, i));
      if (!nuovi.length) { esito.textContent = `I timbri ${trovato.p.nomi.di} ci sono già nel tuo passaporto!`; return; }
      nuovi.forEach(i => { stato.timbri[chiaveTimbro(trovato.p, i)] = true; }); salva();
      campo.value = ""; esito.textContent = ""; campo.blur();
      dopo(trovato.p, nuovi);
    });
  }
  function mostraTimbri(p, nuovi) {
    const frase = nuovi.length > 1 ? `Hai ${nuovi.length} timbri nuovi ${p.nomi.di}!` : `Hai un timbro nuovo ${p.nomi.di}!`;
    apri(`<h2 id="titolo-finestra">Evviva!</h2><p>${frase}</p>
      <div class="trio nuovi">${nuovi.map(i => D.timbro(p.favole[i].copertina, true, p.colore)).join("")}</div>
      <a class="grande giallo" href="#passaporto" data-chiudi>Apri il passaporto</a>`);
    festa(); parlaSeAcceso("Evviva! " + frase);
  }

  /* ---------- schermate ---------- */
  const viste = {};

  viste.home = () => {
    vista.innerHTML = `<section class="home">
      <div class="testa"><h1>Favole dal Mondo <small>Esplora l'Europa</small></h1>
        <p>Tocca un paese colorato e parti!</p></div>
      <div class="quadro">${disegnaMappa({ colori: coloriMappa() })}</div>
      <div class="pulsantoni">
        <a href="#mappa" class="verde">${D.icona.mappa()}<span>Mappa</span></a>
        <a href="#passaporto" class="rosa">${D.icona.passaporto()}<span>Passaporto</span></a>
        <a href="#giochi" class="giallo">${D.icona.giochi()}<span>Giochi</span></a>
      </div></section>`;
    ascoltaMappa(vista, apriPaese);
  };

  viste.mappa = () => {
    let colora = false, colore = "rosso";
    const tinte = Object.keys(COL).filter(c => c !== "nero");
    vista.innerHTML = `<section class="pagina-mappa">
      <div class="lato"><h1>La mappa ${continente.id === "europa" ? "dell'Europa" : ""}</h1>
        <div class="scelta" role="group" aria-label="Che cosa vuoi fare?">
          <button type="button" data-modo="esplora" aria-pressed="true">Esplora</button>
          <button type="button" data-modo="colora" aria-pressed="false">Colora</button></div>
        <p id="guida-mappa">Tocca un paese per aprire la sua scheda.</p>
        <div id="attrezzi" hidden>${tavolozza(tinte, colore)}<button type="button" class="piccolo" id="ripulisci">Ricomincia</button></div>
        <ul class="elenco">${attivi.map(p => `<li><a href="#scheda-${p.id}">${bandiera(p)}<span>${p.nome}</span></a></li>`).join("")}</ul>
        <div class="continenti"><h2>Altri viaggi in arrivo</h2><p>${window.CONTINENTI.filter(c => !c.attivo).map(c => `<span>${c.nome}</span>`).join(" ")}</p></div>
      </div>
      <div class="quadro"></div></section>`;
    const quadro = $(".quadro", vista);
    const ridisegna = () => { quadro.innerHTML = disegnaMappa({ colori: coloriMappa() }); ascoltaMappa(quadro, tocco); };
    const tocco = (p, g) => {
      if (!colora) return apriPaese(p);
      if (!p.attivo) return avviso(inArrivo(p));
      stato.mappa[p.id] = colore; salva();
      $(`g[data-paese="${p.id}"] .terra`, quadro).setAttribute("fill", COL[colore].hex);
    };
    ridisegna();
    ascoltaTavolozza(vista, c => { colore = c; });
    $(".scelta", vista).addEventListener("click", e => {
      const b = e.target.closest("[data-modo]"); if (!b) return;
      colora = b.dataset.modo === "colora";
      $$("[data-modo]", vista).forEach(x => x.setAttribute("aria-pressed", x === b));
      $("#attrezzi").hidden = !colora; $(".elenco", vista).hidden = colora;
      $("#guida-mappa").textContent = colora ? "Scegli un colore e tocca un paese." : "Tocca un paese per aprire la sua scheda.";
    });
    $("#ripulisci").addEventListener("click", () => { stato.mappa = {}; salva(); ridisegna(); });
  };

  viste.scheda = id => {
    const p = paese(id);
    if (!p || !p.attivo) { location.replace("#mappa"); return; }
    const [g1, g2] = p.guide, s = p.saluto;
    const presentazione = `Siamo ${g1.nome} ${g1.chi} e ${g2.nome} ${g2.chi}.`;
    vista.innerHTML = `<article class="scheda" style="--paese:${p.colore}">
      <header class="apertura">
        <div class="guide">${D.testa(g1.disegno)}${D.testa(g2.disegno)}</div>
        <div><h1>${p.nome}</h1><p>${presentazione}</p></div>
        <button type="button" class="saluto" id="saluta" aria-label="Ascolta il saluto: ${s.testo}">
          <b lang="${s.lingua}">${s.testo}</b>${D.icona.voce()}<small>In ${s.nomeLingua} si legge «${s.siLegge}»</small></button>
      </header>
      <section class="foglio colora"><h2>Colora la bandiera</h2>
        <div class="tavolo">
          <svg class="bandiera grande-b" viewBox="0 0 60 40" role="group" aria-label="Bandiera da colorare">
            <defs><pattern id="puntini" width="3" height="3" patternUnits="userSpaceOnUse"><rect width="3" height="3" fill="#eef1f5"/><circle cx="1.5" cy="1.5" r=".45" fill="#b9c1cf"/></pattern></defs>
            ${p.bandiera.map(a => `<path d="${a.d}" data-area="${a.id}" role="button" tabindex="0" aria-label="${a.nome}"/>`).join("")}</svg>
          <div class="modello"><span>È fatta così:</span>${bandiera(p)}</div>
        </div>
        ${tavolozza(Object.keys(COL), p.bandiera[0].colore)}
        <div class="riga"><button type="button" class="piccolo" id="pulisci-bandiera">Ricomincia</button><p class="esito" id="esito-bandiera" role="status"></p></div>
      </section>
      <section class="foglio dove"><div class="titoletto"><h2>Dove siamo</h2>${btnLeggi(p.doveSiamo + " La capitale è " + p.capitale + ".", "Ascolta dove siamo")}</div>
        <div class="con-mappa">${disegnaMappa({ mini: true, nomi: false, evidenzia: [p.id] })}<div>
          <p>${p.doveSiamo}</p><p class="capitale">La capitale è <b>${p.capitale}</b></p></div></div>
      </section>
      <section class="foglio natura"><div class="titoletto"><h2>Mare e monti</h2>${btnLeggi(p.mare + " " + p.monti, "Ascolta mare e monti")}</div>
        <div class="voce-natura">${D.icona.mare()}<p>${p.mare}</p></div>
        <div class="voce-natura">${D.icona.montagna()}<p>${p.monti}</p></div></section>
      <section class="foglio simboli"><h2>Cose da riconoscere</h2>
        <ul>${p.simboli.map(x => `<li>${D.simbolo(x.disegno)}<span>${x.nome}</span></li>`).join("")}</ul></section>
      <section class="foglio favole"><h2>Le 3 favole del libro</h2>
        <ul>${p.favole.map(f => `<li>${D.copertina(f.copertina)}<h3>${f.titolo}</h3></li>`).join("")}</ul>
        <div class="azioni"><button type="button" class="grande rosso" id="ho-il-libro">${D.libro()}Ho il libro</button>
          <a class="grande bianco" id="scopri" href="${p.linkLibri}">Scopri i libri</a></div>
      </section></article>`;

    $("#saluta").addEventListener("click", () => parla(s.testo, s.lingua, s.siLegge));

    // bandiera da colorare
    let colore = p.bandiera[0].colore, festeggiata = false;
    const fatti = stato.bandiere[p.id] || (stato.bandiere[p.id] = {});
    const aree = $$("[data-area]", vista);
    const mostra = () => aree.forEach(a => a.setAttribute("fill", COL[fatti[a.dataset.area]] ? COL[fatti[a.dataset.area]].hex : "url(#puntini)"));
    const giusta = () => p.bandiera.every(a => fatti[a.id] === a.colore);
    const controlla = saluta => {
      const esito = $("#esito-bandiera");
      if (giusta()) { esito.textContent = "Bravissimi! È proprio la bandiera " + p.nomi.di + "."; if (saluta && !festeggiata) { festeggiata = true; festa(); parlaSeAcceso(esito.textContent); } }
      else { festeggiata = false; esito.textContent = p.bandiera.every(a => fatti[a.id]) ? "Che bella! Questa bandiera è tutta tua." : ""; }
    };
    const dipingi = e => { const a = e.target.closest("[data-area]"); if (!a) return; e.preventDefault(); fatti[a.dataset.area] = colore; salva(); mostra(); controlla(true); };
    const tela = $(".grande-b", vista);
    tela.addEventListener("click", dipingi);
    tela.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") dipingi(e); });
    $("#pulisci-bandiera").addEventListener("click", () => { p.bandiera.forEach(a => delete fatti[a.id]); salva(); mostra(); controlla(); });
    ascoltaTavolozza($(".colora", vista), c => { colore = c; });
    mostra(); controlla();

    $("#ho-il-libro").addEventListener("click", () => {
      apri(`<h2 id="titolo-finestra">Hai il libro ${p.nomi.di}?</h2>${moduloCodice("codice-scheda")}`);
      ascoltaCodice($("#codice-scheda"), mostraTimbri);
      $("#codice-scheda-campo").focus();
    });
    // unico link esterno dell'app: prima si chiama un adulto
    $("#scopri").addEventListener("click", e => {
      e.preventDefault();
      if (!/^https:\/\//.test(p.linkLibri)) { avviso("Il link ai libri arriva presto!"); return; }
      apri(`<h2 id="titolo-finestra">Chiama un adulto!</h2><p>Questo pulsante apre un altro sito, con i libri da comprare.</p>
        <a class="grande bianco" href="${p.linkLibri}" target="_blank" rel="noopener noreferrer" data-chiudi>Sono un adulto, apri il sito</a>`);
    });
  };

  viste.passaporto = nuovi => {
    const tot = paesi.length * 3;
    vista.innerHTML = `<section class="passaporto">
      <header><div class="emblema">${D.icona.passaporto()}</div><div><h1>${continente.passaporto}</h1><p><b>${contaTimbri()}</b> timbri su ${tot}</p></div></header>
      <div class="foglio">${moduloCodice("codice-passaporto")}</div>
      <div class="pagine">${paesi.map(p => `<section class="pagina ${p.attivo ? "" : "spenta"}">
        <h2>${bandiera(p)}<span>${p.nome}</span>${p.attivo ? "" : "<small>In arrivo</small>"}</h2>
        <ul class="trio">${[0, 1, 2].map(i => {
          const f = p.favole && p.favole[i], ok = f && haTimbro(p, i);
          return `<li aria-label="${f ? f.titolo : "Favola in arrivo"}: ${ok ? "timbro preso" : "timbro da prendere"}">${D.timbro(f && f.copertina, ok, p.colore)}${f ? `<span>${f.titolo}</span>` : ""}</li>`;
        }).join("")}</ul></section>`).join("")}</div>
      <div class="foglio"><h2>Passaporto a colori da stampare</h2>
      <p>Scarica gratis il passaporto a colori, stampalo e incolla i timbri ritagliati dai libri!</p>
      <p><a class="grande giallo" href="passaporti/passaporto-europeo-a-colori.pdf" download>Passaporto Europeo a colori (PDF)</a></p>
      <p><a class="grande giallo" href="passaporti/passaporto-americano-a-colori.pdf" download>Passaporto Americano a colori (PDF)</a></p></div>
      <p class="fine"><button type="button" class="piccolo" id="azzera">Svuota il passaporto</button></p></section>`;
    ascoltaCodice($("#codice-passaporto"), (p, n) => { viste.passaporto(); mostraTimbri(p, n); });
    $("#azzera").addEventListener("click", () => {
      apri(`<h2 id="titolo-finestra">Chiama un adulto!</h2><p>Vuoi togliere tutti i timbri, i colori e le stelle da questo dispositivo?</p>
        <div class="azioni"><button type="button" class="grande giallo" data-chiudi>No, li tengo</button><button type="button" class="grande bianco" id="azzera-si">Sì, togli tutto</button></div>`);
      $("#azzera-si").addEventListener("click", () => {
        stato = Object.assign(vuoto(), { maiuscolo: stato.maiuscolo, voce: stato.voce }); salva(); finestra.close(); viste.passaporto(); avviso("Si ricomincia da capo!");
      });
    });
  };

  viste.giochi = () => {
    vista.innerHTML = `<section class="giochi"><h1>Giochi</h1>
      <p class="tesoro">${D.stella(true)}<b>${stato.stelle}</b> ${stato.stelle === 1 ? "stella raccolta" : "stelle raccolte"}</p>
      <div class="carte">
        <a href="#gioco-trova" style="--c:#58c987">${D.icona.mappa()}<b>Trova il paese</b><span>Cerca i paesi sulla mappa</span></a>
        <a href="#gioco-bandiere" style="--c:#7fa8ff"><i>${attivi.slice(0, 3).map(bandiera).join("")}</i><b>Bandiere</b><span>Di chi è questa bandiera?</span></a>
        <a href="#gioco-mare" style="--c:#ffd23f"><i>${D.icona.mare()}${D.icona.montagna()}</i><b>Mare o montagna</b><span>E poi nord, sud, vicino e lontano</span></a>
      </div></section>`;
  };

  /* ---------- motore dei giochi ----------
     Ogni domanda: { testo, corpo(html), giusta, scelte:[{id, html}] | mappa:true, errore(id) }
     Giusta al primo colpo = stella. Negli altri casi si riprova con un aiuto, senza perdere nulla. */
  let partita = 0; // cambia a ogni partita: ferma i timer di quella vecchia
  function gioca(titolo, id, creaDomande) {
    const mia = ++partita, domande = creaDomande();
    let n = 0, punti = 0;
    const mostra = () => {
      const q = domande[n]; let errori = 0, chiusa = false;
      vista.innerHTML = `<section class="gioco ${q.mappa ? "con-mappa-g" : ""}">
        <div class="domanda"><p class="passi" aria-label="Domanda ${n + 1} di ${domande.length}">${domande.map((d, i) => `<i class="${i < n ? (d.presa ? "presa" : "vista") : i === n ? "ora" : ""}"></i>`).join("")}</p>
          <div class="titoletto"><h1>${q.testo}</h1>${btnLeggi(q.testo, "Ascolta la domanda")}</div></div>
        <div class="corpo">${q.corpo || ""}</div>
        ${q.scelte ? `<div class="scelte n${q.scelte.length}">${q.scelte.map(s => `<button type="button" data-scelta="${s.id}">${s.html}</button>`).join("")}</div>` : ""}
        <div class="risposta"><p class="esito" role="status"></p><button type="button" class="grande giallo" id="avanti" hidden>Avanti</button></div></section>`;
      const esito = $(".esito", vista), trova = k => $(`[data-scelta="${k}"], g[data-paese="${k}"]`, vista);
      const rispondi = k => {
        if (chiusa) return;
        if (k === q.giusta) {
          chiusa = true; const prima = errori === 0;
          q.presa = prima; if (prima) punti++;
          trova(k).classList.add("giusta");
          const frase = (prima ? "Sì, bravissimi! " : "Trovato! ") + (q.spiega || "");
          esito.textContent = frase; esito.className = "esito bene"; parlaSeAcceso(frase);
          $("#avanti").hidden = false; $("#avanti").textContent = n + 1 < domande.length ? "Avanti" : "Vedi le stelle"; $("#avanti").focus({ preventScroll: true });
          $(".risposta", vista).scrollIntoView({ block: "nearest" });
        } else {
          const dica = q.errore(k);
          if (!dica.gratis) errori++;
          const frase = dica.testo + (errori >= 2 ? " Guarda, ti aiuto io!" : " Riprova!");
          if (errori >= 2) trova(q.giusta).classList.add("aiuto");
          const b = trova(k); if (b.matches("button")) b.classList.add("provata");
          esito.textContent = frase; esito.className = "esito"; parlaSeAcceso(frase);
        }
      };
      if (q.mappa) ascoltaMappa(vista, p => rispondi(p.id));
      $$("[data-scelta]", vista).forEach(b => b.addEventListener("click", () => rispondi(b.dataset.scelta)));
      $("#avanti").addEventListener("click", () => { if (mia !== partita) return; n++; n < domande.length ? mostra() : fine(); });
      parlaSeAcceso(q.testo); scrollTo(0, 0);
    };
    const fine = () => {
      const stelle = Math.max(1, punti); // chi arriva in fondo prende sempre almeno una stella
      stato.stelle += stelle; salva();
      const frase = stelle === 1 ? "Hai preso una stella!" : `Hai preso ${stelle} stelle!`;
      vista.innerHTML = `<section class="gioco finale"><h1>Viaggio finito!</h1>
        <div class="stelle">${domande.map((_, i) => D.stella(i < stelle)).join("")}</div><p>${frase}</p>
        <div class="azioni"><button type="button" class="grande giallo" id="ancora">Gioca ancora</button><a class="grande bianco" href="#giochi">Altri giochi</a></div></section>`;
      $("#ancora").addEventListener("click", () => gioca(titolo, id, creaDomande));
      festa(); parlaSeAcceso("Viaggio finito! " + frase); scrollTo(0, 0);
    };
    mostra();
  }

  const GIOCHI = {
    trova: { titolo: "Trova il paese", domande: () => mescola(attivi).slice(0, 5).map(p => ({
      testo: `Tocca ${p.nomi.il} sulla mappa!`, mappa: true, corpo: `<div class="quadro">${disegnaMappa({ nomi: false })}</div>`,
      giusta: p.id, spiega: p.doveSiamo,
      errore: k => ({ testo: (paese(k).nomi.plurale ? "Questi sono " : "Questa è ").replace("Questa", /^il /.test(paese(k).nomi.il) ? "Questo" : "Questa") + paese(k).nomi.il + ".", gratis: !paese(k).attivo })
    })) },

    bandiere: { titolo: "Bandiere", domande: () => mescola(attivi).slice(0, 5).map(p => ({
      testo: "Di che paese è questa bandiera?", corpo: `<div class="grande-bandiera">${bandiera(p)}</div>`,
      giusta: p.id, spiega: `È la bandiera ${p.nomi.di}.`,
      scelte: mescola([p, ...mescola(attivi.filter(x => x !== p)).slice(0, 2)]).map(x => ({ id: x.id, html: `${sagoma(x)}<span>${x.nome}</span>` })),
      errore: k => ({ testo: `La bandiera ${paese(k).nomi.di} è diversa.` })
    })) },

    mare: { titolo: "Mare o montagna", domande: () => {
      const oggetti = [...mescola(MARE_MONTI.filter(x => x.dove === "mare")).slice(0, 2), ...mescola(MARE_MONTI.filter(x => x.dove === "montagna")).slice(0, 2)];
      const dove = mescola(oggetti).slice(0, 3).map(x => ({
        testo: `Mare o montagna? Dove trovi ${x.nome}?`, corpo: `<div class="oggetto">${D.simbolo(x.disegno)}</div>`,
        giusta: x.dove, spiega: x.dove === "mare" ? "Si trova al mare." : "Si trova in montagna.",
        scelte: [{ id: "mare", html: D.icona.mare() + "<span>Mare</span>" }, { id: "montagna", html: D.icona.montagna() + "<span>Montagna</span>" }],
        errore: () => ({ testo: "Pensaci ancora un po'." })
      }));
      return [...dove, direzione("lat"), direzione("lon"), distanza()].filter(Boolean);
    } }
  };
  const sagoma = p => {
    return `<svg class="sagoma" data-sagoma aria-hidden="true" viewBox="${riquadro(mappa.paesi[p.id])}"><path d="${mappa.paesi[p.id]}" fill="${p.colore}"/></svg>`;
  };
  function riquadro(d) { // i tracciati della mappa usano solo coordinate assolute M/L
    const n = d.match(/-?[\d.]+/g).map(Number), xs = n.filter((_, i) => i % 2 === 0), ys = n.filter((_, i) => i % 2);
    const x = Math.min(...xs), y = Math.min(...ys);
    return [x - 8, y - 8, Math.max(...xs) - x + 16, Math.max(...ys) - y + 16].join(" ");
  }
  const coppie = attivi.flatMap((a, i) => attivi.slice(i + 1).map(b => [a, b]));
  const pari = a => a[Math.floor(Math.random() * a.length)];
  const sceltaPaese = p => ({ id: p.id, html: `<i class="pallino" style="background:${p.colore}"></i><span>${p.nome}</span>` });
  const mappaDi = lista => `<div class="quadro">${disegnaMappa({ nomi: false, evidenzia: lista.map(p => p.id), tocca: [] })}</div>`;

  /* Nord/sud (lat) oppure est/ovest (lon): solo coppie di paesi ben distanti, senza dubbi. */
  function direzione(asse) {
    const buone = coppie.filter(([a, b]) => Math.abs(a.geo[asse] - b.geo[asse]) >= 4.5);
    if (!buone.length) return null;
    const due = mescola(pari(buone)), alto = Math.random() < .5;
    const [nome, dove] = asse === "lat" ? (alto ? ["nord", "in alto"] : ["sud", "in basso"]) : (alto ? ["est", "a destra"] : ["ovest", "a sinistra"]);
    const ord = [...due].sort((a, b) => b.geo[asse] - a.geo[asse]), giusto = alto ? ord[0] : ord[1];
    return { testo: `Quale paese è più a ${nome}? Il ${nome} è ${dove}.`.replace("Il est", "L'est").replace("Il ovest", "L'ovest"), corpo: mappaDi(due), giusta: giusto.id,
      spiega: `${maiusc(giusto.nomi.il)} è più a ${nome}.`, scelte: due.map(sceltaPaese), errore: () => ({ testo: `Il ${nome} è ${dove} sulla mappa.`.replace("Il est", "L'est").replace("Il ovest", "L'ovest") }) };
  }
  function distanza() {
    const km = (a, b) => Math.hypot(a.geo.lat - b.geo.lat, (a.geo.lon - b.geo.lon) * Math.cos((a.geo.lat + b.geo.lat) * Math.PI / 360));
    const casi = attivi.flatMap(p => coppie.filter(c => !c.includes(p)).map(c => ({ p, c: [...c].sort((a, b) => km(p, a) - km(p, b)) }))).filter(({ p, c }) => km(p, c[1]) / km(p, c[0]) >= 1.45);
    if (!casi.length) return null;
    const { p, c } = pari(casi), vicino = Math.random() < .5, giusto = vicino ? c[0] : c[1];
    const come = vicino ? "vicino" : "lontano", da = vicino ? p.nomi.a : p.nomi.di.replace(/^de/, "da");
    return { testo: `Quale paese è più ${come} ${da}?`, corpo: mappaDi([p, ...c]) , giusta: giusto.id,
      spiega: `${maiusc(giusto.nomi.il)} è più ${/^il /.test(giusto.nomi.il) ? come : come.replace(/o$/, "a")} ${da}.`, scelte: mescola(c).map(sceltaPaese),
      errore: () => ({ testo: `Cerca ${p.nomi.il} sulla mappa e guarda bene.` }) };
  }
  viste.gioco = id => { const G = GIOCHI[id]; G ? gioca(G.titolo, id, G.domande) : location.replace("#giochi"); };

  /* ---------- navigazione ---------- */
  const MENU = { mappa: "Mappa", passaporto: "Passaporto", giochi: "Giochi" };
  $$("[data-menu]").forEach(a => { const k = a.dataset.menu; a.innerHTML = D.icona[k]() + `<span>${MENU[k]}</span>`; });
  $("#icona-casa").innerHTML = D.icona.casa();
  let primo = true;
  function vai() {
    const h = location.hash.slice(1) || "home", taglio = h.indexOf("-");
    const nome = taglio < 0 ? h : h.slice(0, taglio), arg = taglio < 0 ? undefined : h.slice(taglio + 1);
    partita++; zitto(); $$(".festa").forEach(f => f.remove()); if (finestra.open) finestra.close();
    const v = Object.hasOwn(viste, nome) ? nome : "home";
    document.body.dataset.vista = v;
    viste[v](arg);
    const attiva = { scheda: "mappa", gioco: "giochi" }[v] || v;
    $$("[data-menu]").forEach(a => a.dataset.menu === attiva ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    if (!primo) { scrollTo(0, 0); vista.focus({ preventScroll: true }); }
    primo = false;
  }
  addEventListener("hashchange", vai);

  document.addEventListener("click", e => { const b = e.target.closest("[data-leggi]"); if (b) parla(b.dataset.leggi); });
  const preferenze = () => {
    document.body.classList.toggle("maiuscolo", stato.maiuscolo);
    $("#btn-lettere").textContent = stato.maiuscolo ? "AA" : "Aa"; $("#btn-lettere").setAttribute("aria-pressed", stato.maiuscolo);
    $("#btn-voce").innerHTML = stato.voce ? D.icona.voce() : D.icona.muto(); $("#btn-voce").setAttribute("aria-pressed", stato.voce);
  };
  $("#btn-lettere").addEventListener("click", () => { stato.maiuscolo = !stato.maiuscolo; salva(); preferenze(); });
  $("#btn-voce").addEventListener("click", () => { stato.voce = !stato.voce; salva(); preferenze(); zitto(); avviso(stato.voce ? "La voce è accesa." : "La voce è spenta."); });
  preferenze(); vai();
})();
