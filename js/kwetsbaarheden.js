const melding = document.getElementById("melding");
const lijst = document.getElementById("lijst");
const sjabloon = document.getElementById("sjabloon");

fetch("https://raw.githubusercontent.com/cisagov/kev-data/main/known_exploited_vulnerabilities.json")
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            return Promise.reject(response.status);
        }
    })
    .then(data => {
        const nieuwste = data.vulnerabilities.slice(0, 6);
        if (nieuwste.length === 0) {
            melding.textContent = "Er staan op dit moment geen kwetsbaarheden in de lijst.";
            return;
        }
        melding.textContent = "";
        for (const lek of nieuwste) {
            const kaartje = sjabloon.content.cloneNode(true);
            kaartje.querySelector('[data-veld="cve"]').textContent = lek.cveID;
            kaartje.querySelector('[data-veld="datum"]').textContent = "Toegevoegd op " + lek.dateAdded;
            kaartje.querySelector('[data-veld="naam"]').textContent = lek.vulnerabilityName;
            kaartje.querySelector('[data-veld="product"]').textContent = lek.vendorProject + " " + lek.product;
            kaartje.querySelector('[data-veld="beschrijving"]').textContent = lek.shortDescription;
            const ransomware = kaartje.querySelector('[data-veld="ransomware"]');
            if (lek.knownRansomwareCampaignUse === "Known") {
                ransomware.textContent = "Gebruikt bij ransomware-aanvallen";
            } else {
                ransomware.textContent = "";
            }
            lijst.append(kaartje);
        }
    })
    .catch(fout => {
        melding.textContent = "De kwetsbaarheden konden niet worden geladen. Probeer het later opnieuw.";
        console.error("Fout bij het ophalen: " + fout);
    });
