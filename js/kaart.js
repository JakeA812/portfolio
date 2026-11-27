const kaart = L.map("kaart").setView([51.2159553, 4.4210476], 15);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
maxZoom: 19,
attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

// een speld met een tekstballon
L.marker([51.2159553, 4.4210476])
.addTo(kaart)
.bindPopup("Antwerpen")
.openPopup();
