const html = document.documentElement;
const knop = document.getElementById("modus-knop");
const logoSvg = document.querySelector("header svg");
const settleEl = logoSvg ? logoSvg.querySelector(".wc-settle") : null;
const animatieDuurMs = 1950;
let bezig = false;

function zetModus(donker) {
  html.classList.toggle("dark", donker);
  if (knop) {
    const tekst = donker ? "Schakel naar lichte modus" : "Schakel naar donkere modus";
    knop.setAttribute("aria-label", tekst);
    knop.setAttribute("title", tekst);
    knop.setAttribute("aria-pressed", String(donker));
  }
}

function speelLogoAnimatie() {
  if (!logoSvg || !knop) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  bezig = true;
  knop.disabled = true;

  logoSvg.classList.add("wc-reset");
  void logoSvg.getBoundingClientRect();
  logoSvg.classList.remove("wc-reset");

  let klaar = false;
  const ontgrendel = () => {
    if (klaar) return;
    klaar = true;
    bezig = false;
    knop.disabled = false;
  };

  if (settleEl) {
    settleEl.addEventListener("animationend", ontgrendel, { once: true });
  }
  window.setTimeout(ontgrendel, animatieDuurMs);
}

const bewaard = localStorage.getItem("modus");
const toestelIsDonker = window.matchMedia("(prefers-color-scheme: dark)").matches;
zetModus(bewaard ? bewaard === "donker" : toestelIsDonker);

if (knop) {
  knop.addEventListener("click", () => {
    if (bezig) return;
    const donker = !html.classList.contains("dark");
    zetModus(donker);
    localStorage.setItem("modus", donker ? "donker" : "licht");
    speelLogoAnimatie();
  });
}
