// Schriftgröße in drei Stufen (normal, groß, sehr groß) für ältere und sehbehinderte Gäste,
// dazu Hell/Dunkel: folgt dem Gerät, außer man wählt selbst (wird gemerkt).
// Wird im <head> geladen, damit die gespeicherte Stufe ohne Flackern gilt. Der Knopf hat die Klasse „schrift“.
(function () {
  const html = document.documentElement;
  html.classList.add("js");
  // Titelbild-Ausschnitt vom letzten Besuch sofort setzen (app.js prüft ihn danach)
  try { const y = localStorage.getItem("titelY"); if (y !== null) html.style.setProperty("--titel-y", y + "%"); } catch (e) {}
  const FAKTOR = [1, 1.125, 1.25];
  let stufe = 1;
  try { stufe = Number(localStorage.getItem("schrift")) || 1; } catch (e) {}
  // Grundgröße vom Gerät (auf dem iPhone die eingestellte Textgröße), darauf die gewählte Stufe
  const basis = parseFloat(getComputedStyle(html).fontSize) || 16;
  function setze() {
    html.dataset.schrift = stufe;
    html.style.fontSize = stufe === 1 ? "" : basis * FAKTOR[stufe - 1] + "px";
  }
  setze();

  const NAMEN = {
    de: ["normal", "groß", "sehr groß"], en: ["normal", "large", "extra large"], fr: ["normale", "grande", "très grande"]
  };
  const TITEL = { de: "Schriftgröße", en: "Text size", fr: "Taille du texte" };
  // Sichtbarer Klartext, damit jeder versteht, was der Knopf tut
  const WORT = {
    de: ["Schrift größer", "Schrift normal"], en: ["Larger text", "Normal text"], fr: ["Texte plus grand", "Texte normal"]
  };
  function beschrifte() {
    const s = NAMEN[html.lang] ? html.lang : "de";
    document.querySelectorAll(".schrift").forEach(b => {
      const text = TITEL[s] + ": " + NAMEN[s][stufe - 1];
      b.title = text;
      b.querySelector(".wort").textContent = WORT[s][stufe === 3 ? 1 : 0];
    });
  }
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".schrift").forEach(b => b.addEventListener("click", () => {
      stufe = stufe % 3 + 1;
      setze();
      try { localStorage.setItem("schrift", stufe); } catch (e) {}
      beschrifte();
      window.dispatchEvent(new Event("resize"));
    }));
    beschrifte();
    // Sprache wechselt: Beschriftung anpassen
    new MutationObserver(beschrifte).observe(html, { attributes: true, attributeFilter: ["lang"] });
  });

  // ---------- Hell / Dunkel ----------
  const dunkelGeraet = matchMedia("(prefers-color-scheme: dark)");
  let thema = null;
  try { thema = localStorage.getItem("thema"); } catch (e) {}
  if (thema) html.dataset.thema = thema;
  const istDunkel = () => html.dataset.thema ? html.dataset.thema === "dunkel" : dunkelGeraet.matches;
  const THEMA_TEXT = {
    de: ["Dunkle Ansicht", "Helle Ansicht"], en: ["Dark view", "Light view"], fr: ["Affichage sombre", "Affichage clair"]
  };
  function zeigeThema() {
    const s = THEMA_TEXT[html.lang] ? html.lang : "de", d = istDunkel();
    document.querySelectorAll(".thema").forEach(b => {
      b.setAttribute("aria-label", THEMA_TEXT[s][d ? 1 : 0]);
      b.title = THEMA_TEXT[s][d ? 1 : 0];
      b.querySelector("use").setAttribute("href", d ? "#i-sonne" : "#i-mond");
    });
    const farbe = document.querySelector('meta[name="theme-color"]');
    if (farbe) farbe.content = d ? "#151412" : "#f3eee6";
  }
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".thema").forEach(b => b.addEventListener("click", () => {
      html.dataset.thema = istDunkel() ? "hell" : "dunkel";
      try { localStorage.setItem("thema", html.dataset.thema); } catch (e) {}
      zeigeThema();
    }));
    zeigeThema();
    new MutationObserver(zeigeThema).observe(html, { attributes: true, attributeFilter: ["lang"] });
  });
  dunkelGeraet.addEventListener?.("change", zeigeThema);
})();
