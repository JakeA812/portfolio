const kaart = L.map("kaart").setView([51.21647045811152, 4.423530668219125], 15);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
maxZoom: 19,
attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

// een speld met een tekstballon
L.marker([51.21647045811152, 4.423530668219125])
.addTo(kaart)
.bindPopup("Zoo Antwerpen: Koningin Astridplein 20-26, 2018 Antwerpen")
.openPopup();
// een rode rechthoek rond het gebouw
L.rectangle([[51.2143, 4.426], [51.2184, 4.421]], { color: "#e60005", weight: 2 }).addTo(kaart);