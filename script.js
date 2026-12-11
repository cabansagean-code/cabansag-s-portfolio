// ========================================
// Highlight Active Navigation Link on Scroll
// ========================================
document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 150) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(current)) {
                link.classList.add("active");
            }
        });
    });

    // ========================================
    // Initialize Main Location Map
    // ========================================
    const map = L.map('main-map').setView([8.365, 124.865], 14);

    // Use Esri tiles
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri'
    }).addTo(map);

    // Array of 11 Locations
    const locations = [
        { name: "My Home", lat: 8.253992690636233, lng: 124.81538768189324, type: "home", desc: "Where I came from." },
        { name: "Northern Bukidnon State College (NBSC)", lat: 8.3601644, lng: 124.8683384, type: "home", desc: "My school." },
        { name: "Jollibee Manolo Fortich", lat: 8.3674375, lng: 124.8654375, type: "food", desc: "Favorite fast food spot." },
        { name: "Our Lady of Immaculate Conception Parish Church", lat: 8.3685938, lng: 124.8657909, type: "landmark", desc: "Local Catholic church." },
        { name: "Manolo Fortich Police Station", lat: 8.3695000, lng: 124.8640000, type: "emergency", desc: "Local police headquarters." },
        { name: "Manolo Fortich Fire Station", lat: 8.3670000, lng: 124.8620000, type: "emergency", desc: "Bureau of Fire Protection." },
        { name: "Manolo Fortich Municipal Hall", lat: 8.3690000, lng: 124.8660000, type: "landmark", desc: "Local government center." },
        { name: "Public Market", lat: 8.3655000, lng: 124.8645000, type: "food", desc: "Local wet and dry market." },
        { name: "Camp Phillips (Del Monte)", lat: 8.3850000, lng: 124.8800000, type: "landmark", desc: "Historical golf course and pineapple plantation." },
        { name: "Manolo Fortich National High School", lat: 8.3630000, lng: 124.8700000, type: "home", desc: "Local public high school." },
        { name: "Barangay Hall", lat: 8.3610000, lng: 124.8660000, type: "emergency", desc: "Local barangay office." }
    ];

    // Custom Marker Colors based on type
    const iconColors = {
        home: "#16a34a",
        food: "#dc2626",
        emergency: "#2563eb",
        landmark: "#d97706"
    };

    // Function to create a colored dot marker
    function createIcon(type) {
        return L.divIcon({
            className: '',
            html: `<div style="background-color: ${iconColors[type]}; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.5);"></div>`,
            iconSize: [22, 22],
            iconAnchor: [11, 11],
            popupAnchor: [0, -11]
        });
    }

    // Add markers to map
    locations.forEach(loc => {
        L.marker([loc.lat, loc.lng], { icon: createIcon(loc.type) })
            .addTo(map)
            .bindPopup(`<b>${loc.name}</b><br><span style="font-size:0.9em; color:#555;">${loc.desc}</span>`);
    });

    // Ensure map renders correctly after page load
    setTimeout(() => {
        map.invalidateSize();
    }, 500);
});