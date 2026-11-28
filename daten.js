// Gemeinsame Einstellungen für die Seite (index.html) und den Admin-Bereich (admin.html).
// Kontaktdaten und Ort hier eintragen – leere Felder werden auf der Seite ausgeblendet.

const SB_URL = "https://owbbsnujnkhyyqvagtai.supabase.co";
const SB_KEY = "sb_publishable_29TK9hJ-e8e4eW9rp_eA8A__EHL2Kga";
const FOTO_URL = SB_URL + "/storage/v1/object/public/fewo/";

const KONTAKT = {
  name: "Ludwig Fichter",
  telefon: "",          // z. B. "+49 123 456789"
  email: "",            // z. B. "ferienwohnung@beispiel.de"
  adresse: "Von-Gienanth-Straße 9, 66996 Schönau (Pfalz)"   // daraus entstehen die Links zu Google Maps und Apple Karten
};

// Ausstattung: Schlüssel → Text in jeder Sprache. Im Admin-Bereich per Häkchen wählbar.
const AUSSTATTUNG = {
  wlan:          { de: "WLAN", en: "Wi-Fi", fr: "Wi-Fi" },
  kueche:        { de: "Voll ausgestattete Küche", en: "Fully equipped kitchen", fr: "Cuisine équipée" },
  spuelmaschine: { de: "Spülmaschine", en: "Dishwasher", fr: "Lave-vaisselle" },
  waschmaschine: { de: "Waschmaschine", en: "Washing machine", fr: "Lave-linge" },
  tv:            { de: "Fernseher", en: "TV", fr: "Télévision" },
  balkon:        { de: "Balkon", en: "Balcony", fr: "Balcon" },
  terrasse:      { de: "Terrasse", en: "Terrace", fr: "Terrasse" },
  garten:        { de: "Garten", en: "Garden", fr: "Jardin" },
  grill:         { de: "Grill", en: "Barbecue", fr: "Barbecue" },
  parkplatz:     { de: "Parkplatz", en: "Parking", fr: "Parking" },
  bettwaesche:   { de: "Bettwäsche & Handtücher", en: "Bed linen & towels", fr: "Draps & serviettes" },
  kinderbett:    { de: "Kinderbett auf Anfrage", en: "Baby cot on request", fr: "Lit bébé sur demande" },
  haustiere:     { de: "Haustiere erlaubt", en: "Pets allowed", fr: "Animaux acceptés" },
  nichtraucher:  { de: "Nichtraucher", en: "Non-smoking", fr: "Non-fumeur" }
};

// Wird gezeigt, solange die Datenbank noch leer oder nicht erreichbar ist.
const STANDARD_WOHNUNGEN = [
  {
    id: "wohnung-1", sort: 1,
    name_de: "Wohnung 1", name_en: "Apartment 1", name_fr: "Appartement 1",
    text_de: "Hier steht bald die Beschreibung der ersten Wohnung.",
    text_en: "A description of the first apartment will follow soon.",
    text_fr: "La description du premier appartement suivra bientôt.",
    gaeste: null, schlafzimmer: null, qm: null, preis_ab: null, mindest_naechte: null,
    ausstattung: [], fewo_url: null, fotos: []
  },
  {
    id: "wohnung-2", sort: 2,
    name_de: "Wohnung 2", name_en: "Apartment 2", name_fr: "Appartement 2",
    text_de: "Hier steht bald die Beschreibung der zweiten Wohnung.",
    text_en: "A description of the second apartment will follow soon.",
    text_fr: "La description du deuxième appartement suivra bientôt.",
    gaeste: null, schlafzimmer: null, qm: null, preis_ab: null, mindest_naechte: null,
    ausstattung: [], fewo_url: null, fotos: []
  }
];

// Ausflugsziele in der Nähe (Angaben aus Wanderführern und Tourismus-Seiten, Stand November 2026).
// ort: kurze Ortsangabe; text: ein bis zwei Sätze. Bewusst ohne Fahrzeiten, die nicht belegt sind.
// suche: Suchbegriff für Google Maps; route: offizielle Seite der Tourist-Info (nur verlinkt, nichts eingebettet).
const AUSFLUEGE = [
  { name: "Wegelnburg", suche: "Wegelnburg, Schönau (Pfalz)", route: "https://www.dahner-felsenland.net/vg_dahner_felsenland/Tourismus/Wandern/Premiumwanderwege/Deutsch-franz%C3%B6sischer%20Burgenweg%2032,8%20km/",
    ort: { de: "Zu Fuß ab Schönau, ca. 45–60 Minuten", en: "On foot from Schönau, approx. 45–60 minutes", fr: "À pied depuis Schönau, env. 45 à 60 minutes" },
    text: { de: "Mit 572 Metern die höchstgelegene Burgruine der Pfalz: eine Wasgauburg aus dem 13. Jahrhundert auf einem freistehenden Felsen.",
            en: "At 572 metres the highest castle ruin in the Palatinate: a 13th-century Wasgau castle on a free-standing rock.",
            fr: "Avec 572 mètres, la ruine de château la plus haute du Palatinat : un château du Wasgau du XIIIe siècle sur un rocher isolé." } },
  { name: "Deutsch-Französischer Burgenweg", suche: "Deutsch-Französischer Burgenweg, Schönau (Pfalz)", route: "https://www.dahner-felsenland.net/vg_dahner_felsenland/Tourismus/Wandern/Premiumwanderwege/Deutsch-franz%C3%B6sischer%20Burgenweg%2032,8%20km/",
    ort: { de: "Premiumwanderweg, 32,8 km · Start in Schönau", en: "Premium hiking trail, 32.8 km · starts in Schönau", fr: "Sentier premium, 32,8 km · départ à Schönau" },
    text: { de: "Verbindet die Burgen auf beiden Seiten der Grenze, darunter Wegelnburg und Fleckenstein. Auch in kürzeren Schleifen zu gehen.",
            en: "Links the castles on both sides of the border, including Wegelnburg and Fleckenstein. Can also be walked in shorter loops.",
            fr: "Relie les châteaux des deux côtés de la frontière, dont le Wegelnburg et le Fleckenstein. Possible aussi en boucles plus courtes." } },
  { name: "Burg Fleckenstein", suche: "Château du Fleckenstein, Lembach",
    ort: { de: "Lembach, Elsass – gleich hinter der Grenze", en: "Lembach, Alsace – just across the border", fr: "Lembach, Alsace – juste de l'autre côté de la frontière" },
    text: { de: "Eine der großen Felsenburgen der Region, rund 90 Meter lang auf einem schmalen Sandsteinfelsen. Besichtigung mit Führungen.",
            en: "One of the great rock castles of the region, around 90 metres long on a narrow sandstone rock. Guided tours available.",
            fr: "L'un des grands châteaux rupestres de la région, long d'environ 90 mètres sur un étroit rocher de grès. Visites guidées." } },
  { name: "Burg Berwartstein", suche: "Burg Berwartstein, Erlenbach bei Dahn",
    ort: { de: "Erlenbach bei Dahn", en: "Erlenbach near Dahn", fr: "Erlenbach, près de Dahn" },
    text: { de: "Die einzige noch bewohnte Burganlage der Pfalz, auf einem Felsklotz über dem Dorf. Besichtigung mit Führung.",
            en: "The only castle in the Palatinate that is still lived in, perched on a rock above the village. Visits with a guided tour.",
            fr: "Le seul château encore habité du Palatinat, perché sur un rocher au-dessus du village. Visite guidée." } },
  { name: "Dahner Felsenpfad", suche: "Dahner Felsenpfad, Dahn", route: "https://www.dahner-felsenland.net/vg_dahner_felsenland/Tourismus/Wandern/Premiumwanderwege/Dahner%20Felsenpfad%2012,7%20km/",
    ort: { de: "Dahn, Premiumwanderweg, ca. 12,5 km", en: "Dahn, premium hiking trail, approx. 12.5 km", fr: "Dahn, sentier premium, env. 12,5 km" },
    text: { de: "Der Klassiker unter den Felsenwegen: schmale Pfade zwischen roten Sandsteintürmen – für trittsichere Wanderer.",
            en: "The classic among the rock trails: narrow paths between red sandstone towers – for sure-footed hikers.",
            fr: "Le classique des sentiers de rochers : chemins étroits entre des tours de grès rouge – pour randonneurs au pied sûr." } },
  { name: "Königsweiher", suche: "Königsweiher, Schönau (Pfalz)",
    ort: { de: "Schönau", en: "Schönau", fr: "Schönau" },
    text: { de: "Ein kleiner Weiher in Schönau, am Weg zur Wegelnburg und zum Fleckenstein – schön für einen kurzen Spaziergang.",
            en: "A small pond in Schönau, on the way to Wegelnburg and Fleckenstein – lovely for a short walk.",
            fr: "Un petit étang à Schönau, sur le chemin du Wegelnburg et du Fleckenstein – idéal pour une courte promenade." } }
];
