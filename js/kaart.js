const kaart = L.map("kaart").setView([51.2159553, 4.4210476], 9);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
maxZoom: 19,
attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

const logo = L.icon({
iconUrl: "images/favicon.png",
iconSize: [32, 32],
iconAnchor: [24, 24],
popupAnchor: [0, -26]
});

// een speld met een tekstballon
L.marker([51.2159553, 4.4210476], { icon: logo, alt: "favicon", title: "favicon" })
.addTo(kaart)
.bindPopup("Antwerpen")
.openPopup();
