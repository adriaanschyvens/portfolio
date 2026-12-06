const kaart = L.map("kaart").setView([51.207, 4.413], 14);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers',
}).addTo(kaart);

const logo = L.icon({
  iconUrl: "logofiles/logo-marker.svg",
  iconSize: [48, 48],
  iconAnchor: [24, 24],
  popupAnchor: [0, -26],
});

L.marker([51.209, 4.418], { icon: logo, alt: "Mijn buurt in Antwerpen", title: "Mijn buurt in Antwerpen" })
  .addTo(kaart)
  .bindPopup("Mijn buurt in Antwerpen")
  .openPopup();

L.rectangle(
  [
    [51.21, 4.41],
    [51.204, 4.42],
  ],
  { color: "#2563eb", weight: 2 },
).addTo(kaart);
