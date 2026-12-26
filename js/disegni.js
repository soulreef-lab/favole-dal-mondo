/* Tutti i disegni dell'app, in SVG. Tratto scuro e colori pieni, come un libro da colorare. */
(function () {
  const I = "#1c2747"; // inchiostro
  const c = (x, y, r, f, e = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
  const o = (x, y, rx, ry, f, e = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`;
  const p = (d, f = "none", e = "") => `<path d="${d}" fill="${f}" ${e}/>`;
  const r = (x, y, w, h, f, rx = 0, e = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${e}/>`;
  const N = 'stroke="none"';
  const g = (s, t = "") => `<g ${t ? `transform="${t}"` : ""} stroke="${I}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${s}</g>`;
  const occhi = (x1 = 38, x2 = 62, y = 52, k = 4) => c(x1, y, k, I, N) + c(x2, y, k, I, N) + c(x1 + 1.4, y - 1.4, k / 3, "#fff", N) + c(x2 + 1.4, y - 1.4, k / 3, "#fff", N);
  const guance = (y = 63, a = 29, b = 71) => c(a, y, 5, "#ff9ec4", N + ' opacity=".7"') + c(b, y, 5, "#ff9ec4", N + ' opacity=".7"');
  const naso = (y = 61, f = I) => o(50, y, 5, 3.6, f, N) + p(`M50 ${y + 3}v4M43 ${y + 8}q3.5 4 7 0q3.5 4 7 0`);

  /* --- teste degli animali, riquadro 100 x 100 --- */
  const teste = {
    riccio: () => p("M50 8l6 9 9-6 3 11 11-2-1 11 11 3-6 10 9 7-9 7 5 10-11 3 0 11H23V71l-11-3 5-10-9-7 9-7-6-10 11-3-1-11 11 2 3-11 9 6z", "#8a5a3c") + o(50, 62, 29, 26, "#ffe0b8") + occhi(39, 61, 57) + guance(68) + o(50, 66, 6, 4.5, I, N) + p("M43 75q7 6 14 0"),
    volpe: () => p("M16 12l26 18H58L84 12l4 38Q80 76 50 92 20 76 12 50z", "#ff8b3d") + p("M22 24l10 9-10 9zM78 24l-10 9 10 9z", "#5a3324") + p("M13 52q20-2 37 24Q67 50 87 52 78 77 50 92 22 77 13 52z", "#fff") + occhi(35, 65, 52) + o(50, 78, 6, 4.5, I, N),
    coniglio: () => p("M34 40Q18 4 32 4t14 34zM66 40Q82 4 68 4T54 38z", "#fff") + p("M35 32Q27 12 32 11t8 20zM65 32Q73 12 68 11t-8 20z", "#ff9ec4", N) + o(50, 62, 32, 29, "#fff") + occhi(38, 62, 57) + guance(69) + naso(66, "#ff7d9c"),
    pasticcere: () => teste.coniglio() + p("M34 36h32v-8q10-4 6-13-5-8-13-4-9-9-18 0-8-4-13 4-4 9 6 13z", "#fff"),
    civetta: () => p("M18 16q14 10 32 10t32-10q6 20 4 42-4 32-36 32T14 58Q12 36 18 16z", "#b98a62") + o(50, 74, 18, 15, "#f3dcc0", N) + c(35, 46, 15, "#fff") + c(65, 46, 15, "#fff") + occhi(36, 64, 47, 6) + p("M45 56h10l-5 10z", "#ffcf26") + p("M42 74q4 4 8 0 4 4 8 0"),
    pittrice: () => teste.civetta() + p("M22 22Q26 4 54 6t26 14Q56 30 22 22z", "#dc2f3c") + p("M54 6l3-5"),
    tasso: () => c(24, 28, 11, "#4d5162") + c(76, 28, 11, "#4d5162") + p("M50 16q36 2 36 38Q80 82 50 90 20 82 14 54q0-36 36-38z", "#fff") + p("M27 26q12-6 17-6-1 26-8 52-16-8-20-20 0-18 11-26zM73 26q-12-6-17-6 1 26 8 52 16-8 20-20 0-18-11-26z", "#4d5162") + c(35, 50, 6, "#fff", N) + c(65, 50, 6, "#fff", N) + occhi(35, 65, 50) + o(50, 74, 7, 5, I, N) + p("M44 81q6 4 12 0"),
    cerbiatta: () => p("M28 38Q4 34 6 20q16-4 28 10zM72 38q24-4 22-18-16-4-28 10z", "#c98a55") + p("M50 16q28 0 27 28-1 14-9 24-6 22-18 22T32 68q-8-10-9-24-1-28 27-28z", "#d99a63") + o(50, 76, 14, 12, "#ffe9cf", N) + c(42, 28, 2.6, "#fff", N) + c(50, 24, 2.6, "#fff", N) + c(58, 28, 2.6, "#fff", N) + occhi(35, 65, 50, 5) + guance(62, 32, 68) + o(50, 71, 6, 4.5, I, N) + p("M43 80q7 5 14 0"),
    cervo: () => p("M34 26Q22 20 22 4M24 14L10 10M29 21L12 24M66 26Q78 20 78 4M76 14l14-4M71 21l17 3", "none", 'stroke-width="5" style="stroke:#8a5a3c"') + g(teste.cerbiatta(), "translate(11 20) scale(.78)"),
    corgi: () => p("M16 50L18 8q18 6 26 22h12Q64 14 82 8l2 42q0 40-34 40T16 50z", "#f0a050") + p("M24 20l12 13-12 8zM76 20L64 33l12 8z", "#ffc9b0", N) + p("M50 26q6 6 6 22 18 6 18 22-6 20-24 20T26 70q0-16 18-22 0-16 6-22z", "#fff", N) + occhi(34, 66, 52) + o(50, 65, 6.5, 5, I, N) + p("M40 73q5 6 10 0 5 6 10 0") + p("M46 77h8v5q-4 6-8 0z", "#ff7d9c"),
    scoiattolo: () => p("M24 40L22 8l18 18zM76 40l2-32-18 18z", "#c8643a") + o(50, 57, 34, 32, "#d9743f") + o(50, 70, 21, 17, "#ffe9cf", N) + occhi(36, 64, 50, 5) + guance(63, 27, 73) + naso(63) + r(45, 75, 10, 7, "#fff", 2),
    foca: () => p("M50 14q36 0 36 40 0 34-36 34T14 54q0-40 36-40z", "#a9bccb") + occhi(34, 66, 48, 6) + o(41, 66, 12, 10, "#e8f0f5") + o(59, 66, 12, 10, "#e8f0f5") + o(50, 58, 6, 4.5, I, N) + p("M34 66l-20-4M34 70l-19 4M66 66l20-4M66 70l19 4", "none", 'stroke-width="2"'),
    gabbiano: () => p("M14 92q-2-30 8-50Q30 14 54 14t28 26q2 20-6 30l4 22z", "#fff") + c(50, 38, 5, I, N) + c(51.6, 36.4, 1.7, "#fff", N) + p("M72 36l24 10q0 8-8 8l-18-4z", "#ffcf26") + p("M71 44l18 4") + p("M14 92q2-26 26-20 18 6 16 20z", "#a9bccb") + c(60, 48, 4.5, "#ff9ec4", N),
    gallo: () => p("M34 30q-8-18 4-18 3-10 12-4 10-8 13 4 12 0 4 18z", "#dc2f3c") + p("M50 22q26 0 26 28 0 14 8 40H16q8-26 8-40 0-28 26-28z", "#fff") + occhi(38, 62, 46) + p("M41 54h18L50 66z", "#ffcf26") + p("M50 66q8 4 4 12t-8 0 4-12z", "#dc2f3c"),
    gattino: () => p("M18 44L20 10l22 14h16l22-14 2 34q2 42-32 42T18 44z", "#ffb14a") + p("M50 24v10M42 25v7M58 25v7") + occhi(37, 63, 52, 5) + naso(62, "#ff7d9c") + p("M26 62l-16-3M26 67l-15 3M74 62l16-3M74 67l15 3", "none", 'stroke-width="2"'),
    lupo: () => p("M18 46L18 8l22 16h20L82 8v38Q76 78 50 92 24 78 18 46z", "#8590a6") + p("M22 52q18 0 28 20 10-20 28-20-6 26-28 40-22-14-28-40z", "#fff") + occhi(36, 64, 48) + o(50, 77, 6, 4.5, I, N),
    maialino: () => p("M20 40L18 12q16 0 24 12zM80 40l2-28q-16 0-24 12z", "#ff86ad") + o(50, 55, 35, 32, "#ffb3cd") + occhi(35, 65, 48) + o(50, 62, 14, 10, "#ff86ad") + c(45, 62, 2.4, I, N) + c(55, 62, 2.4, I, N) + p("M43 77q7 5 14 0"),
    asino: () => p("M34 34Q14 10 24 2q12 2 18 28zM66 34Q86 10 76 2 64 4 58 30z", "#8590a6") + p("M50 22q24 0 24 24l-4 26q-4 20-20 20T30 72l-4-26q0-24 24-24z", "#a3aec2") + o(50, 78, 18, 14, "#e8ecf4") + occhi(38, 62, 46) + c(44, 75, 2.4, I, N) + c(56, 75, 2.4, I, N) + p("M43 84q7 4 14 0"),
    cane: () => p("M50 18q30 0 30 34t-30 36-30-36 30-34z", "#f3dcc0") + p("M24 24Q6 28 10 58q10 8 16-6zM76 24q18 4 14 34-10 8-16-6z", "#8a5a3c") + occhi(38, 62, 48) + naso(62),
    orso: () => c(24, 26, 12, "#8a5a3c") + c(76, 26, 12, "#8a5a3c") + c(50, 54, 35, "#a9713f") + o(50, 66, 15, 12, "#f3dcc0") + occhi(37, 63, 47) + naso(62)
  };

  const viso = (pelle = "#ffd9b8") => c(50, 55, 26, pelle) + occhi(41, 59, 54, 3.4) + guance(62, 35, 65) + p("M43 65q7 7 14 0");

  /* --- simboli e oggetti, riquadro 100 x 100 --- */
  const abete = (x, y, k, f = "#1fa35a") => g(r(45, 78, 10, 16, "#8a5a3c") + p("M50 6l18 26H60l16 22H66l16 24H18l16-24H24l16-22h-8z", f), `translate(${x} ${y}) scale(${k})`);
  const onde = (y, f, a = 0) => p(`M${-20 + a} ${y}q10-10 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0V130H-20z`, f);
  const simboli = {
    stivale: () => p("M34 8h34v42q2 14 18 20 8 4 6 18H46l-4-8v8H30q4-40 4-80z", "#58c987") + p("M34 20h34M46 88h46"),
    colosseo: () => p("M8 88V36q42-22 60-12l24 20v44z", "#f2cf9a") + p("M8 60h84") + [16, 34, 52, 70].map(x => p(`M${x} 88V74q6-9 12 0v14zM${x} 56V${x > 60 ? 48 : 44}q6-9 12 0v${x > 60 ? 8 : 12}z`, "#8a5a3c")).join(""),
    pizza: () => p("M8 26Q50 2 92 26L50 94z", "#ffcf26") + p("M8 26Q50 2 92 26l-5 9Q50 14 13 35z", "#d99a4e") + c(40, 42, 7, "#dc2f3c") + c(62, 46, 7, "#dc2f3c") + c(50, 66, 6, "#dc2f3c") + p("M50 34q6-4 8 2-5 4-8-2z", "#1fa35a"),
    limoni: () => p("M52 30Q60 8 86 12 80 34 52 30z", "#58c987") + p("M14 58q0-22 24-24 20-2 28 14 8 2 6 10-4 4-8 4-8 20-28 18-18-2-22-22z", "#ffe14a") + p("M44 76q2-20 22-20 18 0 22 14 8 4 4 10-4 2-8 0-8 12-22 10-16-2-18-14z", "#ffcf26") + p("M52 30L42 34"),
    eiffel: () => p("M47 6h6l5 40 8 22 16 24H64Q60 74 50 74T36 92H18l16-24 8-22z", "#a9713f") + p("M38 46h24M30 68h40M46 24h8"),
    lavanda: () => p("M50 94V40M30 94Q32 70 26 48M70 94q-2-24 4-46", "none", 'style="stroke:#1fa35a" stroke-width="4"') + [[50, 10], [26, 20], [74, 20]].map(([x, y]) => [0, 11, 22].map(d => o(x - 5, y + d + 4, 6, 6, "#b48bea") + o(x + 5, y + d + 4, 6, 6, "#9465d6")).join("") + o(x, y - 2, 5, 6, "#b48bea")).join(""),
    gallo: teste.gallo,
    foresta: () => abete(-6, 22, .7, "#2f8f63") + abete(38, 22, .7, "#2f8f63") + abete(10, 14, .84),
    abete: () => abete(0, 0, 1),
    cervo: teste.cervo, volpe: teste.volpe,
    bigben: () => p("M34 32L50 4l16 28z", "#4d8f86") + r(32, 32, 36, 62, "#f2cf9a") + c(50, 50, 13, "#fff") + p("M50 42v8l6 4") + p("M40 70v24M50 70v24M60 70v24M32 68h36"),
    autobus: () => r(6, 16, 88, 62, "#dc2f3c", 8) + [14, 34, 54, 74].map(x => r(x, 24, 13, 15, "#cfeefb", 2)).join("") + r(14, 48, 33, 15, "#cfeefb", 2) + r(54, 48, 13, 30, "#cfeefb", 2) + r(74, 48, 13, 15, "#cfeefb", 2) + p("M6 44h88") + c(26, 80, 10, "#3b4260") + c(74, 80, 10, "#3b4260") + c(26, 80, 3, "#fff", N) + c(74, 80, 3, "#fff", N),
    mare: () => `<clipPath id="tondo-mare"><circle cx="50" cy="50" r="42"/></clipPath><g clip-path="url(#tondo-mare)">${r(0, 0, 100, 100, "#dff4fd")}${c(68, 30, 12, "#ffcf26")}${onde(48, "#6cc6f2")}${onde(64, "#3d9fdc", 8)}${onde(80, "#2450b2")}</g>` + c(50, 50, 42, "none"),
    conchiglia: () => p("M38 78Q0 60 12 36 16 26 26 26 30 12 42 14q8-8 16 0 12-2 16 12 10 0 14 10 12 24-26 42l6 14H32z", "#ffb3cd") + p("M44 78L28 30M48 78L43 18M52 78l5-60M56 78l16-48"),
    cigno: () => p("M30 64Q56 40 90 48q4 32-28 38H34Q14 84 14 62 14 48 24 40q6-6 4-14-2-6-8-4Q18 12 28 10q14 0 14 16 0 12-8 20-6 8-4 18z", "#fff") + p("M20 16L4 26l16 0z", "#ff8b3d") + c(28, 18, 2.6, I, N) + p("M46 66q16 10 38-4") + p("M4 88q12-6 23 0t23 0 23 0 23 0", "none", 'style="stroke:#2450b2"'),
    barca: () => p("M52 8v56") + p("M56 10q28 22 32 50H56z", "#ffcf26") + p("M48 18v42H18q8-26 30-42z", "#fff") + p("M8 66h84L78 86H22z", "#dc2f3c") + p("M2 92q12-8 24 0t24 0 24 0 24 0", "none", 'style="stroke:#2450b2" stroke-width="4"'),
    pesce: () => p("M66 50l28-24q-6 24 0 48z", "#ff9f50") + p("M4 50Q30 14 72 50 30 86 4 50z", "#ff9f50") + p("M34 30q12 20 0 40M50 32q10 18 0 36") + occhi(20, 20, 44, 4) + p("M8 56q6 4 10 0"),
    stellamarina: () => p("M50 6l13 27 31 5-22 22 5 32-27-15-27 15 5-32L6 38l31-5z", "#ff8178", 'stroke-width="6" style="stroke:#1c2747"') + occhi(42, 58, 46) + p("M44 56q6 6 12 0"),
    cima: () => p("M4 90L36 34 52 56 66 40 96 90z", "#8590a6") + p("M20 90L56 12 92 90z", "#a3aec2") + p("M56 12L40 46l9-5 7 9 8-9 8 5z", "#fff"),
    funivia: () => p("M2 14L98 30M50 22v18") + r(20, 40, 60, 46, "#dc2f3c", 10) + r(28, 48, 18, 20, "#cfeefb", 3) + r(54, 48, 18, 20, "#cfeefb", 3) + p("M20 76h60"),
    baita: () => r(20, 48, 60, 42, "#a9713f") + p("M20 62h60M20 76h60") + r(42, 60, 16, 30, "#5a3324") + p("M50 12L6 52h16l28-22 28 22h16z", "#fff") + r(66, 14, 10, 16, "#dc2f3c") + p("M2 90h96"),
    sci: () => p("M30 94L26 18q0-12 8-12", "none", 'stroke-width="9"') + p("M30 94L26 18q0-12 8-12", "none", 'stroke-width="4" style="stroke:#ff8b3d"') + p("M50 94l4-76q0-12-8-12", "none", 'stroke-width="9"') + p("M50 94l4-76q0-12-8-12", "none", 'stroke-width="4" style="stroke:#ff8b3d"') + p("M72 92V22M88 92V22") + p("M66 82h12M82 82h12") + c(72, 18, 4, "#dc2f3c") + c(88, 18, 4, "#dc2f3c")
  };

  /* --- copertine delle favole, riquadro 120 x 110 --- */
  const cielo = f => r(-5, -5, 130, 120, f, 0, N);
  const prato = (f = "#58c987", y = 84) => p(`M-5 ${y}q60-16 130 0v40H-5z`, f);
  const luna = (x, y) => c(x, y, 11, "#fff3b0", N);
  const stelline = a => a.map(([x, y]) => c(x, y, 1.8, "#fff", N)).join("");
  const fuochi = [[14, 16], [34, 28], [60, 10], [104, 40], [20, 46]];
  const met = (t, x, y, k) => g(teste[t](), `translate(${x} ${y}) scale(${k})`);
  const copertine = {
    gatto: () => cielo("#cfeefb") + prato() + r(48, 66, 24, 22, "#ffb14a", 8) + p("M42 78h16v26H28q0-10 14-10zM78 78H62v26h30q0-10-14-10z", "#dc2f3c") + p("M42 84h16M62 84h16") + met("gattino", 27, 12, .66) + p("M40 26q20-9 40 0-3 6-20 6t-20-6z", "#2450b2") + p("M47 23q1-16 13-16t13 16q-13-4-26 0z", "#2450b2") + p("M71 17q18-18 24-6-6 12-23 11z", "#ffcf26"),
    cenerentola: () => cielo("#6a7fd6") + stelline(fuochi) + luna(96, 20) + p("M-5 84L32 40q8-6 16 0L84 84z", "#8d6fb0") + p("M36 38q4-12 0-20 8 4 6 20z", "#ff8b3d") + p("M-5 82h130v40H-5z", "#3d9fdc") + p("M20 88q40-10 80 0 6 16-4 18-36 6-72 0-10-4-4-18z", "#dc2f3c") + p("M34 84q-2-24 10-24 8 20 28 16 16-2 16 10-26 2-38-6v8H40v-8z", "#ffcf26") + c(76, 77, 3.4, "#fff"),
    giufa: () => cielo("#ffe08a") + c(100, 18, 11, "#ff8b3d") + prato("#e9b65e") + g(r(56, 22, 38, 70, "#a9713f", 2) + p("M62 30h26v22H62zM62 60h26v24H62z") + c(63, 56, 2.5, "#ffcf26"), "rotate(14 74 56)") + r(32, 66, 22, 26, "#58c987", 6) + p("M36 92v12M50 92v12M50 72q12 0 16-8", "none", 'stroke-width="5"') + g(viso() + p("M22 46q2-26 28-26t28 26z", "#dc2f3c"), "translate(8 12) scale(.7)"),
    cappuccetto: () => cielo("#d9f2c9") + abete(-14, 18, .7, "#2f8f63") + abete(76, 18, .7, "#2f8f63") + prato() + p("M60 12q38 6 40 94H20Q22 18 60 12z", "#dc2f3c") + g(viso() + p("M28 44Q50 20 72 44 50 38 28 44z", "#8a5a3c"), "translate(8 6) scale(1.04)") + p("M54 90l6-4 6 4-6 5z", "#ffcf26"),
    bella: () => cielo("#f7c9dd") + p("M66 84V40l8-14 8 14v10h10V34l8-14 8 14v50z", "#b48bea") + p("M70 54h6v8h-6zM96 46h6v8h-6z", "#ffcf26") + prato("#58c987", 86) + p("M42 100Q46 80 42 58", "none", 'stroke-width="5" style="stroke:#1f7a48"') + p("M44 82q14-12 20 0-12 8-20 0zM42 74Q30 62 22 72q8 10 20 2z", "#1fa35a") + p("M20 40q0-14 10-18 4-10 14-8 12-2 14 10 8 6 4 18-6 18-20 18T20 40z", "#dc2f3c") + p("M30 24q-2 14 12 16 14 0 16-16M42 40q-8-8 0-16 8 4 0 16M24 46q10 8 18-6 10 14 18 4"),
    pollicino: () => cielo("#3c4f93") + stelline(fuochi) + luna(98, 20) + abete(-8, 22, .6, "#2f8f63") + abete(24, 20, .5, "#2f8f63") + prato("#3f9a68", 72) + p("M80 62V44h26v18z", "#ffe0b8") + p("M74 46l19-18 19 18z", "#dc2f3c") + r(89, 50, 8, 12, "#ffcf26") + [[88, 70, 3], [80, 77, 3.4], [88, 85, 4], [76, 92, 4.4], [60, 98, 5]].map(([x, y, k]) => o(x, y, k * 1.3, k, "#fff")).join("") + r(30, 82, 14, 16, "#ff8b3d", 4) + g(viso() + p("M24 50Q24 24 50 26t26 24Q50 36 24 50z", "#8a5a3c"), "translate(14 45) scale(.46)"),
    biancaneve: () => cielo("#ffe9a8") + prato() + p("M60 40Q44 26 28 38 14 54 28 80q14 22 32 12 18 10 32-12 14-26 0-42-16-12-32 2z", "#dc2f3c") + p("M60 40q-2-14 6-22", "none", 'stroke-width="5"') + p("M66 24q16-14 28-2-14 12-28 2z", "#1fa35a") + p("M30 48q-6 10 0 20", "none", 'style="stroke:#fff" stroke-width="5"') + [[14, "#2450b2"], [106, "#ff8b3d"]].map(([x, f]) => p(`M${x - 11} 100q2-22 14-26 0 14 8 26z`, f) + p(`M${x - 12} 101h23`, "none", 'stroke-width="5" style="stroke:#fff"')).join(""),
    hansel: () => cielo("#cfeefb") + abete(-16, 18, .66) + abete(72, 18, .66) + prato() + r(28, 50, 64, 50, "#c9803f") + p("M60 10L16 54q4 8 11 2 6 6 11 0 6 6 11 0 6 6 11 0 6 6 11 0 6 6 11 0 6 6 11 0 7 6 11-2z", "#ff9ec4") + p("M51 100V80q9-14 18 0v20z", "#8a4a24") + r(34, 66, 12, 12, "#ffcf26", 2) + r(74, 66, 12, 12, "#ffcf26", 2) + [[60, 24, "#1fa35a"], [48, 38, "#ffcf26"], [72, 38, "#2450b2"], [60, 46, "#dc2f3c"]].map(([x, y, f]) => c(x, y, 4, f)).join(""),
    musicanti: () => cielo("#3c4f93") + stelline(fuochi) + luna(100, 18) + prato("#3f9a68", 92) + met("asino", 34, 62, .52) + met("cane", 38, 40, .42) + met("gattino", 42, 22, .34) + met("gallo", 46, 4, .26) + p("M20 74v-18l10-3v17", "none", 'style="stroke:#ffcf26"') + c(17, 75, 3.5, "#ffcf26", N) + c(27, 71, 3.5, "#ffcf26", N) + p("M96 62V48", "none", 'style="stroke:#ffcf26"') + c(93, 63, 3.5, "#ffcf26", N),
    porcellini: () => cielo("#cfeefb") + r(66, 28, 40, 60, "#e07a5a") + p("M60 32l26-24 26 24z", "#8a4a24") + p("M66 44h40M66 56h40M80 32v12M94 44v12") + prato() + met("maialino", 2, 46, .5) + met("maialino", 68, 48, .5) + met("maialino", 32, 52, .56),
    jack: () => cielo("#aee3f8") + p("M56 108Q36 92 58 76T56 46 62 22", "none", 'stroke-width="10"') + p("M56 108Q36 92 58 76T56 46 62 22", "none", 'stroke-width="5" style="stroke:#1fa35a"') + [[60, 78, 1], [54, 58, -1], [48, 92, -1], [62, 44, 1]].map(([x, y, v]) => p("M0 0q10-16 26-6-4 14-26 6z", "#58c987", `transform="translate(${x} ${y}) scale(${v} 1)"`)).join("") + p("M62 22V6h8v6h8V6h8v6h8V6h8v16z", "#b48bea") + p("M30 34q-10-14 8-16 8-12 22-2 12-8 22 0 16-6 20 6 14 4 4 14z", "#fff") + prato("#58c987", 98) + r(84, 76, 14, 18, "#dc2f3c", 4) + g(viso() + p("M24 48Q30 24 50 26t26 22Q50 40 24 48z", "#ffb14a"), "translate(67 40) scale(.48)"),
    riccioli: () => cielo("#ffd3bd") + r(-5, 84, 130, 40, "#c9803f") + [[36, 30], [30, 46], [34, 62], [84, 30], [90, 46], [86, 62], [48, 20], [60, 16], [72, 20]].map(([x, y]) => c(x, y, 11, "#ffcf26")).join("") + g(viso() + p("M26 46Q50 18 74 46 50 34 26 46z", "#ffcf26"), "translate(7 -6) scale(1.06)") + [[22, 11], [58, 14], [98, 18]].map(([x, k]) => p(`M${x - k} 86h${2 * k}q0 ${k}-${k} ${k}t-${k}-${k}z`, "#6cc6f2") + o(x, 86, k, 3.5, "#fff3d6")).join(""),
    sirenetta: () => cielo("#ffd3bd") + c(28, 34, 13, "#ffcf26") + p("M62 88Q50 62 66 42 74 32 70 24l12 4Q92 60 84 88z", "#3cc0a5") + p("M72 28Q52 28 50 8q18-2 26 14Q86 6 104 10q-4 20-24 20z", "#3cc0a5") + p("M66 50q5 5 9 0 5 5 9 0M62 62q5 5 11 0 6 5 12 0M62 74q6 5 12 0 6 5 12 0") + onde(82, "#3d9fdc") + onde(96, "#2450b2", 8) + g(simboli.conchiglia(), "translate(6 72) scale(.32)"),
    anatroccolo: () => cielo("#d9f2c9") + p("M96 84V34M106 84V44", "none", 'style="stroke:#1f7a48" stroke-width="4"') + r(92, 22, 8, 20, "#8a5a3c", 4) + r(102, 34, 8, 18, "#8a5a3c", 4) + p("M20 74q10 10 24 2-8-14-6-30 2-24 24-24t22 22q0 12-10 18 14 6 16-2 4 26-26 30H42Q22 90 20 74z", "#a3aec2") + p("M44 74q12-10 26 0-6 14-26 0z", "#8590a6") + p("M39 42L20 48l18 6z", "#ff8b3d") + c(52, 40, 4, I, N) + c(53.5, 38.5, 1.4, "#fff", N) + onde(88, "#6cc6f2") + onde(100, "#3d9fdc", 8),
    soldatino: () => cielo("#cfeefb") + r(-5, 92, 130, 30, "#c9803f") + r(52, 80, 11, 20, "#2450b2") + r(48, 96, 18, 7, "#23232b", 3) + r(42, 54, 36, 30, "#dc2f3c", 5) + p("M44 56l32 26M76 56L44 82", "none", 'style="stroke:#fff"') + c(60, 69, 3, "#ffcf26") + p("M42 60l-9 18M78 60l10 14") + p("M90 88V26", "none", 'stroke-width="5"') + p("M90 26l-4 10h8z", "#e8ecf4") + g(viso(), "translate(27 6) scale(.66)") + p("M44 36V8q16-8 32 0v28q-16-6-32 0z", "#23232b") + c(60, 20, 4.5, "#ffcf26")
  };

  const svg = (vb, s, cls, titolo) => `<svg viewBox="${vb}" class="${cls || ""}" ${titolo ? `role="img" aria-label="${titolo}"` : 'aria-hidden="true"'}>${g(s)}</svg>`;
  const guide = { coniglio: "pasticcere", civetta: "pittrice" };

  window.DISEGNI = {
    testa: n => svg("0 0 100 100", teste[guide[n] || n](), "dis"),
    simbolo: n => svg("0 0 100 100", simboli[n](), "dis"),
    copertina: n => svg("0 0 120 110", copertine[n](), "cop"),
    /* Timbro: colorato se sbloccato, grigio col lucchetto se no. */
    timbro(n, aperto, colore) {
      if (!aperto) return svg("0 0 100 100", `<g style="stroke:#9aa3b5">${c(50, 50, 44, "#eceff4", 'stroke-dasharray="7 7"')}${p("M39 48v-9q0-11 11-11t11 11v9", "none", 'stroke-width="6"')}${r(32, 47, 36, 28, "#c3cad7", 6)}</g>` + c(50, 59, 4, "#7d879b", N) + p("M50 60v7", "none", 'style="stroke:#7d879b"'), "timbro");
      const id = "t" + n;
      return svg("0 0 100 100", `<clipPath id="${id}"><circle cx="50" cy="50" r="35"/></clipPath>` + c(50, 50, 46, colore, `stroke-dasharray="1 7" stroke-width="6" style="stroke:${colore}"`) + c(50, 50, 44, colore) + `<g clip-path="url(#${id})">${g(copertine[n](), "translate(4 8) scale(.77)")}</g>` + c(50, 50, 35, "none"), "timbro aperto");
    },
    stella: piena => svg("0 0 100 100", p("M50 8l13 27 30 4-22 21 6 30-27-15-27 15 6-30L7 39l30-4z", piena ? "#ffcf26" : "#eceff4", 'stroke-width="5"'), "stella"),
    libro: () => svg("0 0 100 100", p("M50 26Q32 14 8 20v58q24-6 42 6 18-12 42-6V20q-24-6-42 6z", "#fff") + p("M50 26v58") + c(29, 46, 10, "#58c987") + p("M62 40q10-4 20-3M62 52q10-4 20-3M62 64q10-4 20-3"), "dis"),
    icona: {
      mappa: () => svg("0 0 100 100", p("M8 24l28-10 28 10 28-10v62L64 86 36 76 8 86z", "#fff") + p("M8 24l28-10v62L8 86z", "#58c987") + p("M64 24l28-10v62L64 86z", "#ffcf26") + p("M36 14v62M64 24v62") + p("M50 60q-12-14-12-22a12 12 0 0 1 24 0q0 8-12 22z", "#dc2f3c") + c(50, 38, 4, "#fff"), "dis"),
      passaporto: () => svg("0 0 100 100", r(18, 6, 64, 88, "#a52a4c", 8) + c(50, 42, 18, "#ffcf26") + p("M32 42h36M50 24q-14 18 0 36M50 24q14 18 0 36") + p("M34 74h32"), "dis"),
      giochi: () => svg("0 0 100 100", p("M10 34h22q-6-22 10-22t10 22h22v20q22-6 22 9T74 72v20H10V72q20 6 20-9T10 54z", "#ff8178") + occhi(34, 54, 62) + p("M38 74q6 6 12 0"), "dis"),
      casa: () => svg("0 0 100 100", p("M18 48v42h64V48", "#ffcf26") + p("M6 54L50 12l44 42z", "#dc2f3c") + r(41, 60, 18, 30, "#fff"), "dis"),
      voce: () => svg("0 0 100 100", p("M12 38h18l24-20v64L30 62H12z", "#fff") + p("M66 36q10 14 0 28M78 24q20 26 0 52", "none", 'stroke-width="7"'), "dis"),
      muto: () => svg("0 0 100 100", p("M12 38h18l24-20v64L30 62H12z", "#fff") + p("M66 38l24 24M90 38L66 62", "none", 'stroke-width="7"'), "dis"),
      mare: () => svg("0 0 100 100", simboli.mare().replace(/tondo-mare/g, "tondo-mare2"), "dis"),
      montagna: () => svg("0 0 100 100", simboli.cima(), "dis"),
      lucchetto: () => svg("0 0 100 100", p("M32 46V34q0-20 18-20t18 20v12", "none", 'stroke-width="8"') + r(20, 46, 60, 42, "#ffcf26", 8) + c(50, 64, 5, I), "dis")
    },
    grezzo: { barca: simboli.barca, pesce: simboli.pesce, gruppo: g }
  };
})();
