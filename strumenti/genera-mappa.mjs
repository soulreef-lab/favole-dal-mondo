/* Rigenera js/mappa-europa.js (serve solo per aggiungere nuove sagome).
   In una cartella a parte:  npm i world-atlas topojson-client topojson-simplify d3-geo
   poi, da quella cartella:  node genera-mappa.mjs mappa-europa.js
   Per aggiungere un paese: codice numerico ISO 3166 e id usato in dati.js, nell'elenco "ids". */
import fs from 'fs';import * as t from 'topojson-client';import * as ts from 'topojson-simplify';import * as g from 'd3-geo';
let w=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
w=ts.presimplify(w);w=ts.simplify(w,0.035);
const ids={'380':'italia','250':'francia','276':'germania','826':'regno-unito','208':'danimarca','752':'svezia','756':'svizzera','300':'grecia','724':'spagna','578':'norvegia','372':'irlanda','528':'paesi-bassi'};
const W=1000,H=1040;
const box={type:'MultiPoint',coordinates:[[-10.5,51],[-9.5,36.5],[-6,58.5],[5,62.5],[17,62.5],[27.5,40],[27,35],[15,36]]};
const pr=g.geoConicConformal().rotate([-9,0]).parallels([40,60]).fitExtent([[25,20],[W-25,H-25]],box).clipExtent([[-10,-10],[W+10,H+10]]);
const path=g.geoPath(pr).digits(1);
const all=w.objects.countries.geometries;
const clean=(f,min)=>{ // toglie isolette minuscole
 const c=f.geometry.type=='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;
 return c.map(p=>({type:'Polygon',coordinates:[p[0]]})).filter(p=>path.area(p)>min).map(p=>path(p)).filter(Boolean).join('')};
const paesi={},centri={};
for(const [n,k] of Object.entries(ids)){const f=t.feature(w,all.find(a=>a.id==n));
 paesi[k]=clean(f,k=='danimarca'?25:k=='regno-unito'?130:60);
 const polys=(f.geometry.type=='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates).map(p=>({type:'Polygon',coordinates:p})).sort((a,b)=>path.area(b)-path.area(a));
 centri[k]=path.centroid(polys[0]).map(Math.round);
 console.log(k,centri[k],path.bounds(polys[0]).flat().map(Math.round).join(),paesi[k].length)}
const altri=clean({geometry:t.merge(w,all.filter(a=>!ids[a.id]))},60);
console.log('altri',altri.length);
fs.writeFileSync(process.argv[2],`/* GENERATO: sagome semplificate da Natural Earth 1:50m (pubblico dominio). */
window.MAPPE = window.MAPPE || {};
window.MAPPE.europa = {
  viewBox: "0 0 ${W} ${H}",
  // terre sullo sfondo, non toccabili
  sfondo: "${altri}",
  // una sagoma per ogni paese: la chiave e' l'id usato in dati.js
  paesi: {
${Object.entries(paesi).map(([k,d])=>`    "${k}": "${d}"`).join(',\n')}
  }
};
`)
