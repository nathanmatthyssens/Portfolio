const kaart = L.map("kaart").setView([51.1895, 4.37906], 15);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { 
    maxZoom: 19, 
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers' 
}).addTo(kaart); 

const logo = L.icon({
    iconUrl: "assets/images/logo-marker.svg",
    iconSize: [48,48],
    iconAnchor: [24,24],
    popupAnchor: [0,-26]
})

L.marker([51.1895, 4.37906], {
    icon: logo,
    alt: "NM-logo op kaart van Kiel",
    title: "Kiel, Antwerpen"
})
    .addTo(kaart)
    .bindPopup("Kiel, Antwerpen")
    .openPopup();