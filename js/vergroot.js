const vergroting = document.getElementById("vergroting");
const groteFoto = document.getElementById("vergroting-foto");
const sluitKnop = document.getElementById("vergroting-sluit");

for (const knop of document.querySelectorAll("[data-vergroot]")) {
    knop.addEventListener("click", () => {
        const foto = knop.querySelector("img");
        groteFoto.src = foto.src;
        groteFoto.alt = foto.alt;
        vergroting.showModal();
    });
}

sluitKnop.addEventListener("click", () => {
    vergroting.close();
});

vergroting.addEventListener("click", event => {
    if (event.target === vergroting) {
        vergroting.close();
    }
});
