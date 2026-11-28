// Schriftgröße in drei Stufen (normal, groß, sehr groß) für ältere und sehbehinderte Gäste.
// Wird im <head> geladen, damit die gespeicherte Stufe ohne Flackern gilt. Der Knopf hat die Klasse „schrift“.
(function () {
  const html = document.documentElement;
  let stufe = 1;
  try { stufe = Number(localStorage.getItem("schrift")) || 1; } catch (e) {}
  html.dataset.schrift = stufe;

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
      html.dataset.schrift = stufe;
      try { localStorage.setItem("schrift", stufe); } catch (e) {}
      beschrifte();
      window.dispatchEvent(new Event("resize"));
    }));
    beschrifte();
    // Sprache wechselt: Beschriftung anpassen
    new MutationObserver(beschrifte).observe(html, { attributes: true, attributeFilter: ["lang"] });
  });
})();
