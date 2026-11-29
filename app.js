// Öffentliche Seite: Texte in drei Sprachen, Wohnungen und Belegung aus Supabase.

const TEXTE = {
  de: {
    tab_gegend: "Gegend", tab_start: "Start", tab_wohnungen: "Wohnungen",
    nav_wohnungen: "Wohnungen", nav_impressionen: "Impressionen", nav_ausfluege: "Ausflüge", nav_lage: "Lage", nav_kontakt: "Kontakt",
    kicker_impressionen: "Die Gegend", titel_impressionen: "Felsen, Wald & Burgen",
    kicker_ausfluege: "In der Nähe", titel_ausfluege: "Ausflugsziele", auf_karte: "Auf der Karte", zur_route: "Route & Beschreibung",
    kicker_stimmen: "Gästestimmen", titel_stimmen: "Das sagen unsere Gäste",
    stimmen_quelle: "über FeWo-direkt", alle_bewertungen: "Alle Bewertungen auf FeWo-direkt:",
    hero_kicker: "Dahner Felsenland · Pfälzerwald",
    hero_titel: "Zwischen Felsen und Wald",
    hero_text: "Zwei gemütliche Ferienwohnungen zwischen Wald und roten Sandsteinfelsen – ideal zum Wandern, Klettern und Durchatmen.",
    bildzeile: "Blick ins Tal im Herbst",
    hero_knopf: "Wohnungen ansehen", hero_frei: "Freie Termine", hero_lage: "Lage & Anfahrt",
    zum_inhalt: "Zum Inhalt springen",
    fakt_1: "2 Ferienwohnungen", fakt_2: "Im Herzen des Wasgaus", fakt_3: "Persönlich vermietet von Familie Fichter",
    kicker_wohnungen: "Unsere Wohnungen", titel_wohnungen: "Zuhause auf Zeit",
    titel_lage: "So finden Sie uns", titel_kontakt: "Fragen? Wir helfen gern",
    nur_deutsch: "",
    ausstattung: "Ausstattung", belegung: "Belegung", frei: "frei", belegt: "belegt",
    buchen: "Bei FeWo-direkt buchen", anfragen: "Anfragen",
    gaeste: n => n + (n == 1 ? " Gast" : " Gäste"),
    schlafzimmer: n => n + " Schlafzimmer",
    qm: n => n + " m²",
    preis_ab: "ab", pro_nacht: "/ Nacht", preis_anfrage: "Preis auf Anfrage",
    mindest: n => "Mindestaufenthalt " + n + (n == 1 ? " Nacht" : " Nächte"),
    keine_fotos: "Fotos folgen",
    lage_text: "Die Wohnungen liegen im Dahner Felsenland im südlichen Pfälzerwald (Wasgau) – einer Landschaft aus Wald, Burgruinen und roten Sandsteinfelsen.",
    karte_google: "Google Maps", karte_apple: "Apple Karten",
    kontakt_text: "Am einfachsten buchen Sie direkt über FeWo-direkt. Bei Fragen erreichen Sie uns so:",
    kontakt_folgt: "Kontaktdaten folgen.",
    nach_oben: "Nach oben",
    impressum: "Impressum & Datenschutz"
  },
  en: {
    tab_gegend: "Area", tab_start: "Home", tab_wohnungen: "Apartments",
    nav_wohnungen: "Apartments", nav_impressionen: "Impressions", nav_ausfluege: "Day trips", nav_lage: "Location", nav_kontakt: "Contact",
    kicker_impressionen: "The area", titel_impressionen: "Rocks, forest & castles",
    kicker_ausfluege: "Nearby", titel_ausfluege: "Places to visit", auf_karte: "View on map", zur_route: "Route & description",
    kicker_stimmen: "Guest reviews", titel_stimmen: "What our guests say",
    stimmen_quelle: "via FeWo-direkt", alle_bewertungen: "All reviews on FeWo-direkt:",
    hero_kicker: "Dahner Felsenland · Palatinate Forest",
    hero_titel: "Between rocks and forest",
    hero_text: "Two cosy holiday apartments between forest and red sandstone rocks – perfect for hiking, climbing and unwinding.",
    bildzeile: "View into the valley in autumn",
    hero_knopf: "See the apartments", hero_frei: "Availability", hero_lage: "Location & directions",
    zum_inhalt: "Skip to content",
    fakt_1: "2 holiday apartments", fakt_2: "In the heart of the Wasgau", fakt_3: "Personally let by the Fichter family",
    kicker_wohnungen: "Our apartments", titel_wohnungen: "A home away from home",
    titel_lage: "How to find us", titel_kontakt: "Questions? We're happy to help",
    nur_deutsch: "Please note: our host speaks German only – and the local Palatinate dialect. Booking via FeWo-direkt is the easiest way.",
    ausstattung: "Amenities", belegung: "Availability", frei: "available", belegt: "booked",
    buchen: "Book on FeWo-direkt", anfragen: "Enquire",
    gaeste: n => n + (n == 1 ? " guest" : " guests"),
    schlafzimmer: n => n + (n == 1 ? " bedroom" : " bedrooms"),
    qm: n => n + " m²",
    preis_ab: "from", pro_nacht: "/ night", preis_anfrage: "Price on request",
    mindest: n => "Minimum stay " + n + (n == 1 ? " night" : " nights"),
    keine_fotos: "Photos coming soon",
    lage_text: "The apartments are in the Dahner Felsenland in the southern Palatinate Forest (Wasgau) – a landscape of forest, castle ruins and red sandstone rocks.",
    karte_google: "Google Maps", karte_apple: "Apple Maps",
    kontakt_text: "The easiest way to book is directly via FeWo-direkt. For questions you can reach us here:",
    kontakt_folgt: "Contact details will follow.",
    nach_oben: "Back to top",
    impressum: "Legal notice & privacy"
  },
  fr: {
    tab_gegend: "Région", tab_start: "Accueil", tab_wohnungen: "Logements",
    nav_wohnungen: "Appartements", nav_impressionen: "Impressions", nav_ausfluege: "Excursions", nav_lage: "Situation", nav_kontakt: "Contact",
    kicker_impressionen: "La région", titel_impressionen: "Rochers, forêts & châteaux",
    kicker_ausfluege: "À proximité", titel_ausfluege: "Idées d'excursions", auf_karte: "Voir sur la carte", zur_route: "Itinéraire & description",
    kicker_stimmen: "Avis des hôtes", titel_stimmen: "Ce que disent nos hôtes",
    stimmen_quelle: "via FeWo-direkt", alle_bewertungen: "Tous les avis sur FeWo-direkt :",
    hero_kicker: "Dahner Felsenland · Forêt du Palatinat",
    hero_titel: "Entre rochers et forêt",
    hero_text: "Deux appartements de vacances confortables entre forêt et rochers de grès rouge – idéal pour la randonnée, l'escalade et la détente.",
    bildzeile: "Vue sur la vallée en automne",
    hero_knopf: "Voir les appartements", hero_frei: "Disponibilités", hero_lage: "Situation & accès",
    zum_inhalt: "Aller au contenu",
    fakt_1: "2 appartements de vacances", fakt_2: "Au cœur du Wasgau", fakt_3: "Loué personnellement par la famille Fichter",
    kicker_wohnungen: "Nos appartements", titel_wohnungen: "Un chez-soi le temps des vacances",
    titel_lage: "Comment nous trouver", titel_kontakt: "Des questions ? Nous sommes là",
    nur_deutsch: "À noter : notre hôte ne parle qu'allemand – et le dialecte du Palatinat. Le plus simple est de réserver via FeWo-direkt.",
    ausstattung: "Équipements", belegung: "Disponibilités", frei: "libre", belegt: "réservé",
    buchen: "Réserver sur FeWo-direkt", anfragen: "Demander",
    gaeste: n => n + (n == 1 ? " personne" : " personnes"),
    schlafzimmer: n => n + (n == 1 ? " chambre" : " chambres"),
    qm: n => n + " m²",
    preis_ab: "à partir de", pro_nacht: "/ nuit", preis_anfrage: "Prix sur demande",
    mindest: n => "Séjour minimum " + n + (n == 1 ? " nuit" : " nuits"),
    keine_fotos: "Photos à venir",
    lage_text: "Les appartements se trouvent dans le Dahner Felsenland, au sud de la forêt du Palatinat (Wasgau) – un paysage de forêts, de châteaux en ruine et de rochers de grès rouge.",
    karte_google: "Google Maps", karte_apple: "Plans (Apple)",
    kontakt_text: "Le plus simple est de réserver directement sur FeWo-direkt. Pour toute question :",
    kontakt_folgt: "Coordonnées à venir.",
    nach_oben: "Haut de page",
    impressum: "Mentions légales & confidentialité"
  }
};

const $ = s => document.querySelector(s);
let sprache = waehleSprache();
let wohnungen = STANDARD_WOHNUNGEN;
let belegt = [];
let impressionen = [];
let stimmen = [];
let einstellungen = {};   // aus fewo_einstellungen, z. B. { titelbild: {y}, kalender: {sichtbar} }

function waehleSprache() {
  const url = new URLSearchParams(location.search).get("lang");
  let gespeichert = null;
  try { gespeichert = localStorage.getItem("sprache"); } catch (e) {}
  const browser = (navigator.language || "de").slice(0, 2);
  return [url, gespeichert, browser].find(s => s in TEXTE) || "de";
}

function t(schluessel, wert) {
  const x = TEXTE[sprache][schluessel];
  return typeof x === "function" ? x(wert) : x;
}

function feld(w, name) {
  return w[name + "_" + sprache] || w[name + "_de"] || "";
}

function icon(name) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", "ic");
  const use = document.createElementNS(ns, "use");
  use.setAttribute("href", "#i-" + name);
  svg.append(use);
  return svg;
}

async function lade(pfad) {
  const r = await fetch(SB_URL + "/rest/v1/" + pfad, { headers: { apikey: SB_KEY } });
  if (!r.ok) throw new Error(r.status);
  return r.json();
}

async function start() {
  $("#jahr").textContent = new Date().getFullYear();
  document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => {
    sprache = b.dataset.lang;
    try { localStorage.setItem("sprache", sprache); } catch (e) {}
    zeige();
  });
  zeige();
  try {
    const heute = new Date().toISOString().slice(0, 10);
    const [w, b] = await Promise.all([
      lade("fewo_wohnungen?select=*&order=sort"),
      lade("fewo_belegt?select=wohnung,von,bis&bis=gte." + heute)
    ]);
    if (w.length) wohnungen = w;
    belegt = b;
    zeige();
  } catch (e) {
    console.warn("Daten nicht geladen, zeige Platzhalter:", e);
  }
  // Getrennt geladen: fehlen diese Tabellen noch, bleiben die Wohnungen trotzdem sichtbar.
  const [i, s, e] = await Promise.all([
    lade("fewo_impressionen?select=pfad,text_de,text_en,text_fr&order=sort").catch(() => []),
    lade("fewo_stimmen?select=text,name,monat&order=sort").catch(() => []),
    lade("fewo_einstellungen?select=schluessel,wert").catch(() => [])
  ]);
  impressionen = i;
  stimmen = s;
  einstellungen = Object.fromEntries(e.map(x => [x.schluessel, x.wert]));
  zeige();
}

function zeige() {
  document.documentElement.lang = sprache;
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === sprache));
  document.querySelectorAll("[data-t]").forEach(el => el.textContent = t(el.dataset.t));
  $(".nach-oben").setAttribute("aria-label", t("nach_oben"));
  document.querySelectorAll(".hinweis-sprache, .hinweis-klein").forEach(el => el.hidden = !t("nur_deutsch"));

  zeigeImpressionen();
  zeigeAusfluege();
  zeigeStimmen();

  // Umschalter zwischen den Wohnungen: bleibt oben stehen, solange man bei den Wohnungen ist
  const sprung = $("#wohnung-sprung");
  sprung.textContent = "";
  wohnungen.forEach((w, i) => {
    const a = document.createElement("a");
    a.href = "#" + w.id;
    a.innerHTML = "<span></span>";
    a.querySelector("span").textContent = String(i + 1).padStart(2, "0");
    a.append(" " + feld(w, "name"));
    sprung.append(a);
  });

  const liste = $("#liste");
  liste.textContent = "";
  wohnungen.forEach(w => liste.append(baueWohnung(w)));

  $("#adresse").hidden = !KONTAKT.adresse;
  $("#adresse span").textContent = KONTAKT.adresse;
  // Kein eingebettetes Kartenfenster: nur Links, so lädt die Seite nichts von Google oder Apple.
  const ziel = encodeURIComponent(KONTAKT.adresse);
  $("#karten").hidden = !KONTAKT.adresse;
  $("#karte-google").href = "https://www.google.com/maps/search/?api=1&query=" + ziel;
  $("#karte-apple").href = "https://maps.apple.com/?address=" + ziel;

  const kl = $("#kontaktliste");
  kl.textContent = "";
  const eintrag = (ic, text, href) => {
    const li = document.createElement("li");
    li.append(icon(ic));
    const el = document.createElement(href ? "a" : "span");
    if (href) el.href = href;
    el.textContent = text;
    li.append(el); kl.append(li);
  };
  if (KONTAKT.telefon) eintrag("telefon", KONTAKT.telefon, "tel:" + KONTAKT.telefon.replace(/[^+\d]/g, ""));
  if (KONTAKT.email) eintrag("mail", KONTAKT.email, "mailto:" + KONTAKT.email);
  if (KONTAKT.adresse) eintrag("ort", KONTAKT.adresse);
  if (!kl.children.length) eintrag("mail", t("kontakt_folgt"));
}

function baueWohnung(w) {
  const el = $("#vorlage-wohnung").content.firstElementChild.cloneNode(true);
  el.id = w.id;
  el.querySelectorAll("[data-t]").forEach(x => x.textContent = t(x.dataset.t));
  el.querySelector(".name").textContent = feld(w, "name");
  el.querySelector(".text").textContent = feld(w, "text");

  const eck = el.querySelector(".eckdaten");
  [["gaeste", "gast", w.gaeste], ["schlafzimmer", "bett", w.schlafzimmer], ["qm", "flaeche", w.qm]].forEach(([k, ic, v]) => {
    if (!v) return;
    const li = document.createElement("li");
    li.append(icon(ic), t(k, v));
    eck.append(li);
  });

  const aus = el.querySelector(".ausstattung");
  (w.ausstattung || []).forEach(k => {
    if (!AUSSTATTUNG[k]) return;
    const li = document.createElement("li");
    li.append(icon("haken"), AUSSTATTUNG[k][sprache]);
    aus.append(li);
  });
  if (!aus.children.length) { aus.previousElementSibling.remove(); aus.remove(); }

  if (w.preis_ab) {
    el.querySelector(".preis-ab").textContent = t("preis_ab");
    el.querySelector(".preis-betrag").textContent = Number(w.preis_ab).toLocaleString(sprache) + " €";
    el.querySelector(".preis-nacht").textContent = t("pro_nacht");
  } else {
    el.querySelector(".preis-ab").textContent = t("preis_anfrage");
  }
  el.querySelector(".mindest").textContent = w.mindest_naechte ? t("mindest", w.mindest_naechte) : "";

  const buchen = el.querySelector(".buchen");
  if (w.fewo_url) buchen.href = w.fewo_url;
  else if (KONTAKT.email) {
    buchen.href = "mailto:" + KONTAKT.email + "?subject=" + encodeURIComponent(feld(w, "name"));
    buchen.removeAttribute("target");
    buchen.querySelector("span").textContent = t("anfragen");
  } else buchen.remove();

  // Den Kalender erst zeigen, wenn er im Admin freigeschaltet ist (also mit FeWo-direkt abgeglichen wird).
  const kalenderAn = !!einstellungen.kalender?.sichtbar;
  el.querySelector(".kalender-box").id = "kalender-" + w.id;
  el.querySelector(".kalender-box").hidden = !kalenderAn;
  el.querySelector(".frei-link").hidden = !kalenderAn;
  el.querySelector(".frei-link").href = "#kalender-" + w.id;

  baueFotos(el.querySelector(".fotos"), w);
  baueKalender(el, w.id);
  return el;
}

function zeigeImpressionen() {
  $("#impressionen").hidden = !impressionen.length;
  document.querySelectorAll(".nav-impressionen").forEach(a => a.hidden = !impressionen.length);
  const box = $("#impressionen-fotos");
  box.textContent = "";
  const pfade = impressionen.map(b => b.pfad);
  const texte = impressionen.map(b => feld(b, "text"));
  impressionen.forEach((b, i) => {
    const fig = document.createElement("figure");
    const knopf = document.createElement("button");
    knopf.type = "button";
    const img = document.createElement("img");
    // Erst das kleine Vorschaubild laden; fehlt es (ältere Fotos), das große.
    img.src = FOTO_URL + encodeURI(b.pfad.replace(/\.jpg$/, "-klein.jpg"));
    img.onerror = () => { img.onerror = null; img.src = FOTO_URL + encodeURI(b.pfad); };
    img.alt = texte[i] || t("titel_impressionen");
    img.loading = "lazy";
    knopf.append(img);
    knopf.onclick = () => oeffneGalerie(pfade, i, texte);
    fig.append(knopf);
    if (texte[i]) {
      const cap = document.createElement("figcaption");
      cap.textContent = texte[i];
      fig.append(cap);
    }
    box.append(fig);
  });
}

function zeigeAusfluege() {
  const liste = $("#ausflug-liste");
  liste.textContent = "";
  AUSFLUEGE.forEach((a, i) => {
    const li = document.createElement("li");
    const nr = document.createElement("span");
    nr.className = "nr";
    nr.textContent = String(i + 1).padStart(2, "0");
    const h = document.createElement("h3");
    h.textContent = a.name;
    const ort = document.createElement("p");
    ort.className = "ort";
    ort.textContent = a.ort[sprache];
    const text = document.createElement("p");
    text.textContent = a.text[sprache];
    // Nur Links (öffnen in neuem Tab), nichts eingebettet: Daten gehen erst beim Klick an Google bzw. die Tourist-Info.
    const links = document.createElement("p");
    links.className = "links";
    const verweis = (href, text) => {
      const l = document.createElement("a");
      l.href = href;
      l.target = "_blank";
      l.rel = "noopener";
      l.append(text, icon("pfeil"));
      links.append(l);
    };
    verweis("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(a.suche), t("auf_karte"));
    if (a.route) verweis(a.route, t("zur_route"));
    li.append(nr, h, ort, text, links);
    liste.append(li);
  });
}

function zeigeStimmen() {
  $("#stimmen").hidden = !stimmen.length;
  const box = $("#stimmen-liste");
  box.textContent = "";
  stimmen.forEach(s => {
    const q = document.createElement("blockquote");
    const p = document.createElement("p");
    p.textContent = "„" + s.text + "“";
    const wer = document.createElement("footer");
    wer.textContent = [s.name, s.monat, t("stimmen_quelle")].filter(Boolean).join(" · ");
    q.append(p, wer);
    box.append(q);
  });
  const links = $("#bewertungen");
  links.textContent = "";
  const mitLink = wohnungen.filter(w => w.fewo_url);
  links.hidden = !mitLink.length;
  if (!mitLink.length) return;
  links.append(t("alle_bewertungen") + " ");
  mitLink.forEach((w, i) => {
    if (i) links.append(" · ");
    const a = document.createElement("a");
    a.href = w.fewo_url;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = feld(w, "name");
    links.append(a);
  });
}

function baueFotos(box, w) {
  const fotos = w.fotos || [];
  if (!fotos.length) {
    box.classList.add("leer");
    const p = document.createElement("span");
    p.textContent = t("keine_fotos");
    box.append(icon("haus"), p);
    return;
  }
  fotos.slice(0, 5).forEach((f, i) => {
    const b = document.createElement("button");
    b.type = "button";
    if (i === 0) b.className = "gross";
    const img = document.createElement("img");
    img.src = FOTO_URL + encodeURI(f);
    img.alt = feld(w, "name") + " – Foto " + (i + 1);
    img.loading = i === 0 ? "eager" : "lazy";
    b.append(img);
    b.onclick = () => oeffneGalerie(fotos, i);
    box.append(b);
  });
  if (fotos.length > 1) {
    const mehr = document.createElement("span");
    mehr.className = "mehr";
    mehr.textContent = "1 / " + fotos.length;
    box.firstElementChild.append(mehr);
  }
  box.dataset.anzahl = Math.min(fotos.length, 5);
}

// ---------- Galerie ----------
const galerie = { fotos: [], texte: [], i: 0 };
function oeffneGalerie(fotos, i, texte = []) {
  galerie.fotos = fotos; galerie.texte = texte; galerie.i = i;
  zeigeFoto();
  $("#galerie").showModal();
}
function zeigeFoto() {
  const d = $("#galerie");
  d.querySelector("img").src = FOTO_URL + encodeURI(galerie.fotos[galerie.i]);
  d.querySelector(".zaehler").textContent = (galerie.i + 1) + " / " + galerie.fotos.length;
  d.querySelector(".unterschrift").textContent = galerie.texte[galerie.i] || "";
}
function blaettern(s) {
  galerie.i = (galerie.i + s + galerie.fotos.length) % galerie.fotos.length;
  zeigeFoto();
}
$("#galerie .zu").onclick = () => $("#galerie").close();
$("#galerie .links").onclick = () => blaettern(-1);
$("#galerie .rechts").onclick = () => blaettern(1);
$("#galerie").addEventListener("click", e => { if (e.target.id === "galerie") e.target.close(); });
document.addEventListener("keydown", e => {
  if (!$("#galerie").open) return;
  if (e.key === "ArrowLeft") blaettern(-1);
  if (e.key === "ArrowRight") blaettern(1);
});

// ---------- Kalender ----------
// Ein Eintrag "von–bis" belegt die Nächte von der Anreise bis vor dem Abreisetag.
function istBelegt(wohnung, tag) {
  return belegt.some(b => b.wohnung === wohnung && b.von <= tag && tag < b.bis);
}

function iso(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function monateSichtbar() {
  return window.innerWidth <= 760 ? 1 : window.innerWidth <= 1000 ? 2 : 3;
}

function baueKalender(el, wohnung) {
  const box = el.querySelector(".kalender");
  let versatz = 0;
  const maxVersatz = 11;
  const zeichne = () => {
    box.textContent = "";
    for (let m = 0; m < monateSichtbar(); m++) box.append(baueMonat(wohnung, versatz + m));
    el.querySelector(".zurueck").disabled = versatz === 0;
    el.querySelector(".vor").disabled = versatz >= maxVersatz;
  };
  el.querySelector(".zurueck").onclick = () => { versatz = Math.max(0, versatz - 1); zeichne(); };
  el.querySelector(".vor").onclick = () => { versatz = Math.min(maxVersatz, versatz + 1); zeichne(); };
  zeichne();
}

function baueMonat(wohnung, versatz) {
  const jetzt = new Date();
  const erster = new Date(jetzt.getFullYear(), jetzt.getMonth() + versatz, 1);
  const heute = iso(jetzt);
  const div = document.createElement("div");
  div.className = "monat";
  const titel = document.createElement("p");
  titel.className = "monat-name";
  titel.textContent = erster.toLocaleDateString(sprache, { month: "long", year: "numeric" });
  div.append(titel);

  const raster = document.createElement("div");
  raster.className = "tage";
  for (let i = 0; i < 7; i++) {
    const s = document.createElement("span");
    s.className = "wtag";
    s.textContent = new Date(2024, 0, 1 + i).toLocaleDateString(sprache, { weekday: "short" }).slice(0, 2);
    raster.append(s);
  }
  const leer = (erster.getDay() + 6) % 7;
  for (let i = 0; i < leer; i++) raster.append(document.createElement("span"));
  const tageImMonat = new Date(erster.getFullYear(), erster.getMonth() + 1, 0).getDate();
  for (let d = 1; d <= tageImMonat; d++) {
    const tag = iso(new Date(erster.getFullYear(), erster.getMonth(), d));
    const s = document.createElement("span");
    s.textContent = d;
    const stand = tag < heute ? "vorbei" : istBelegt(wohnung, tag) ? "belegt" : "frei";
    s.className = "tag " + stand;
    if (stand !== "vorbei") s.setAttribute("aria-label", d + ". " + erster.toLocaleDateString(sprache, { month: "long" }) + ": " + t(stand));
    raster.append(s);
  }
  div.append(raster);
  return div;
}

let spalten = monateSichtbar();
window.addEventListener("resize", () => {
  if (monateSichtbar() !== spalten) { spalten = monateSichtbar(); zeige(); }
});

// ---------- Titelbild ----------
// Ein im Admin hochgeladenes Titelbild ersetzt das Standardfoto; dessen Bildzeile passt dann nicht mehr.
const heroFoto = $(".hero-foto");
function pruefeTitelbild() {
  if (heroFoto.complete && heroFoto.naturalWidth) $(".bildzeile").hidden = !heroFoto.currentSrc.endsWith("bilder/titelbild.jpg");
}
heroFoto.addEventListener("load", pruefeTitelbild);
pruefeTitelbild();

// Titelbild erst zeigen, wenn es geladen UND richtig ausgerichtet ist – dann einmal weich einblenden.
// Den Ausschnitt (im Admin per Regler) merkt sich der Browser, damit er beim nächsten Besuch sofort stimmt.
let titelAusschnitt = false, titelGeladen = false;
try { titelAusschnitt = localStorage.getItem("titelY") !== null; } catch (e) {}
const titelZeigen = () => { if (titelAusschnitt && titelGeladen) heroFoto.classList.add("bereit"); };
lade("fewo_einstellungen?select=wert&schluessel=eq.titelbild")
  .then(([e]) => {
    const y = e?.wert?.y;
    if (typeof y !== "number") return;
    document.documentElement.style.setProperty("--titel-y", y + "%");
    try { localStorage.setItem("titelY", y); } catch (err) {}
  })
  .catch(() => {})
  .finally(() => { titelAusschnitt = true; titelZeigen(); });
const titelBildDa = () => { if (heroFoto.complete && heroFoto.naturalWidth) { titelGeladen = true; titelZeigen(); } };
heroFoto.addEventListener("load", titelBildDa);
titelBildDa();
setTimeout(() => heroFoto.classList.add("bereit"), 3000);   // zur Sicherheit: spätestens nach 3 s zeigen

// ---------- Feste Menüleiste ----------
// Erscheint, sobald das Titelbild vorbei ist. Mit Abstand zwischen Ein- und Ausblenden,
// damit sie beim Hin- und Herwippen (iPhone) nicht flackert.
const leiste = $(".leiste");
let leisteDa = false;
function pruefeLeiste() {
  const grenze = $(".hero").offsetHeight;
  const an = leisteDa ? scrollY > grenze - 220 : scrollY > grenze - 80;
  if (an === leisteDa) return;
  leisteDa = an;
  [leiste, tabbar, $(".statusleiste")].forEach(el => {
    el.classList.toggle("da", an);
    el.querySelectorAll("a, button").forEach(x => x.tabIndex = an ? 0 : -1);
  });
  leiste.setAttribute("aria-hidden", !an);
}
// Untere Leiste: den Bereich hervorheben, in dem man gerade ist
const tabbar = $(".tabbar");
let tabTick = false;
function markiereBereich() {
  tabTick = false;
  let aktiv = null;
  tabbar.querySelectorAll("a").forEach(a => {
    const ziel = document.querySelector(a.getAttribute("href"));
    if (ziel && !a.hidden && ziel.getBoundingClientRect().top < innerHeight * 0.4) aktiv = a;
  });
  // Nur ändern, was sich wirklich ändert (sonst rechnet der Browser bei jedem Bild neu → Ruckeln)
  const markiere = (a, an) => { if (a.hasAttribute("aria-current") !== an) an ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); };
  tabbar.querySelectorAll("a").forEach(a => markiere(a, a === aktiv));
  // Wohnungs-Umschalter: die Wohnung markieren, die man gerade sieht
  const umschalter = [...document.querySelectorAll("#wohnung-sprung a")];
  let wohnungAktiv = umschalter[0];
  umschalter.forEach(a => {
    const w = document.querySelector(a.getAttribute("href"));
    if (w && w.getBoundingClientRect().top < innerHeight * 0.45) wohnungAktiv = a;
  });
  umschalter.forEach(a => markiere(a, a === wohnungAktiv));
}
// Höhen der festen Leisten als CSS-Werte: oben (Computer) und unten (Handy), damit nichts verdeckt wird
function leistenHoehen() {
  const html = document.documentElement;
  // Nur setzen, wenn sich ein Wert geändert hat: Safari meldet beim Scrollen (Adressleiste fährt ein) ständig „resize“
  const setze = (name, wert) => { if (html.style.getPropertyValue(name) !== wert) html.style.setProperty(name, wert); };
  setze("--leiste-h", (getComputedStyle(leiste).display === "none" ? 0 : leiste.offsetHeight) + "px");
  setze("--tabbar-h", (getComputedStyle(tabbar).display === "none" ? 0 : tabbar.offsetHeight) + "px");
  setze("--fuss-h", $(".fuss").offsetHeight + "px");
}
addEventListener("resize", leistenHoehen);
addEventListener("load", leistenHoehen);   // nach dem Laden der Schriften stimmt die Höhe genau
leistenHoehen();
addEventListener("scroll", () => { if (!tabTick) { tabTick = true; requestAnimationFrame(markiereBereich); } }, { passive: true });
window.addEventListener("scroll", pruefeLeiste, { passive: true });
pruefeLeiste();

// ---------- Neu laden: immer oben auf der Startseite ----------
// Der Browser soll sich die Scroll-Position nicht merken, und ein alter #Abschnitt in der Adresse wird entfernt.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
if (location.hash) history.replaceState(null, "", location.pathname + location.search);
window.scrollTo(0, 0);

// ---------- Weiches Gleiten zu den Bereichen ----------
// Eigene, sanfte Bewegung statt des harten Sprungs des Browsers: langsam anfahren, gleiten, weich ankommen.
// Dauer je nach Strecke 0,55–1 s. Scrollt oder tippt man dazwischen, hört sie sofort auf.
const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
let gleitet = null;
function gleite(ziel) {
  ziel = Math.max(0, Math.min(ziel, document.documentElement.scrollHeight - innerHeight));
  if (ruhig) { window.scrollTo(0, ziel); return; }
  cancelAnimationFrame(gleitet);
  // Fotos unterwegs vorher laden, damit nichts mitten im Gleiten nachgeladen werden muss
  document.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = "eager"; i.decoding = "async"; });
  // Weite Wege: erst ohne Bewegung bis knapp vor das Ziel, dann nur das letzte Stück ruhig hineingleiten.
  // So rast nie die ganze Seite verwischt vorbei, man sieht nur, wie der Bereich gelassen heranfährt.
  const stueck = innerHeight * 0.85;
  if (Math.abs(ziel - scrollY) > stueck) window.scrollTo(0, ziel - Math.sign(ziel - scrollY) * stueck);
  const start = scrollY, weg = ziel - start, beginn = performance.now();
  const dauer = 550 + 450 * Math.min(1, Math.abs(weg) / stueck);   // höchstens 1 Sekunde
  const kurve = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;   // sanft an, sanft aus
  const schritt = jetzt => {
    const x = Math.min(1, (jetzt - beginn) / dauer);
    window.scrollTo(0, start + weg * kurve(x));
    if (x < 1) gleitet = requestAnimationFrame(schritt);
  };
  gleitet = requestAnimationFrame(schritt);
}
["wheel", "touchstart", "keydown"].forEach(ev => addEventListener(ev, () => cancelAnimationFrame(gleitet), { passive: true }));
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute("href");
  const el = id === "#start" ? document.body : document.querySelector(id);
  if (!el) return;
  e.preventDefault();
  // Ziel ist die Überschrift des Bereichs (nicht der leere Abstand darüber), mit etwas Luft
  const anker = id === "#start" ? null : el.querySelector(".bereich-kopf, .wohnung-kopf, .kontakt-karte") || el;
  const oben = anker ? anker.getBoundingClientRect().top + scrollY - 24 : 0;
  // Landet man unterhalb des Titelbilds, ist die feste Leiste da – um ihre Höhe weniger weit scrollen
  const leisteH = oben > $(".hero").offsetHeight - 80 ? leiste.offsetHeight : 0;
  // Bei einer Wohnung steht zusätzlich der Umschalter oben
  const umschalterH = el.classList.contains("wohnung") ? $("#wohnung-sprung").offsetHeight + 8 : 0;
  gleite(oben - leisteH - umschalterH);
});

// ---------- Nach oben ----------
const nachOben = $(".nach-oben");
const ring = nachOben.querySelector("circle");
const umfang = 2 * Math.PI * 26;
ring.style.strokeDasharray = umfang;
function scrollStand() {
  const max = document.documentElement.scrollHeight - innerHeight;
  // Ab dem Seitenende übernimmt der Link „Nach oben“ in der Fußzeile.
  const fussOben = $(".fuss").getBoundingClientRect().top;
  nachOben.classList.toggle("sichtbar", scrollY > innerHeight * 0.6 && fussOben > innerHeight - 20);
  ring.style.strokeDashoffset = umfang * (1 - (max > 0 ? scrollY / max : 0));
}
// höchstens einmal pro Bild rechnen; am Handy ist der Knopf ausgeblendet, dann gar nicht
let standTick = false;
const handy = matchMedia("(max-width: 760px)");
window.addEventListener("scroll", () => {
  if (standTick || handy.matches) return;
  standTick = true;
  requestAnimationFrame(() => { standTick = false; scrollStand(); });
}, { passive: true });
document.querySelectorAll(".nach-oben, .hoch-link").forEach(b => b.onclick = () => gleite(0));
scrollStand();

start();
