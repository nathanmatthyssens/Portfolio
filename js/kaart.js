const kaart = L.map("kaart").setView([51.19218, 4.38407], 16);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { 
    maxZoom: 19, 
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers' 
}).addTo(kaart); 

L.marker([51.19218, 4.38407])
    .addTo(kaart)
    .bindPopup("Kielpark Antwerpen")
    .openPopup(); 