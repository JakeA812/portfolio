const cookieBtn = document.getElementById("cookieBtn");
const fortune = document.getElementById("fortune");

let fortunes = [];

async function loadFortunes() {
    try {
        const response = await fetch("./json/fortunes.json");
        fortunes = await response.json();
    } catch (error) {
        fortune.textContent = "Fortunes konden niet geladen worden.";
    }
}

cookieBtn.addEventListener("click", () => {

    if (fortunes.length === 0) {
        fortune.textContent = "Even laden...";
        return;
    }

    const randomIndex =
        Math.floor(Math.random() * fortunes.length);

    fortune.textContent =
        fortunes[randomIndex].tekst;
});

loadFortunes();