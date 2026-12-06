const bewaardeKeuze = localStorage.getItem("modus");
const toestelDonker = window.matchMedia("(prefers-color-scheme: dark)").matches;
document.documentElement.classList.toggle("dark", bewaardeKeuze ? bewaardeKeuze === "donker" : toestelDonker);
