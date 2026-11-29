const kaart = L.map("kaart").setView([51.207, 4.413], 14);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers',
}).addTo(kaart);

L.marker([51.209, 4.418])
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
