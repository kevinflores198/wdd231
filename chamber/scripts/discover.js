import { places } from "../data/discover.mjs";

const grid = document.getElementById("discover-grid");
const visitBanner = document.getElementById("visit-banner");
const visitMessage = document.getElementById("visit-message");
const visitClose = document.getElementById("visit-close");
const dialog = document.getElementById("place-dialog");
const dialogTitle = document.getElementById("dialog-title");
const dialogAddress = document.getElementById("dialog-address");
const dialogDescription = document.getElementById("dialog-description");
const dialogMap = document.getElementById("dialog-map");

const MS_PER_DAY = 1000 * 60 * 60 * 24;
const VISIT_KEY = "discover-last-visit";

// Build the 8 cards from the data file
function createCard(place, index) {
    const card = document.createElement("article");
    card.className = `discover-card area-${index + 1}`;

    const title = document.createElement("h2");
    title.textContent = place.name;

    const figure = document.createElement("figure");
    const image = document.createElement("img");
    image.src = `images/discover/${place.image}`;
    image.alt = place.alt;
    image.width = 300;
    image.height = 200;
    image.loading = "lazy";
    image.decoding = "async";
    figure.append(image);

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    description.textContent = place.description;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "level-button";
    button.textContent = "Learn more";
    button.addEventListener("click", () => openDialog(place));

    card.append(title, figure, address, description, button);
    return card;
}

function openDialog(place) {
    dialogTitle.textContent = place.name;
    dialogAddress.textContent = place.address;
    dialogDescription.textContent = place.description;
    dialogMap.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name}, ${place.address}`)}`;
    dialog.showModal();
}

dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
        dialog.close();
    }
});

grid.append(...places.map(createCard));

// Visit message using localStorage
function getVisitMessage() {
    const now = Date.now();
    const lastVisit = Number(localStorage.getItem(VISIT_KEY));

    localStorage.setItem(VISIT_KEY, now);

    if (!lastVisit) {
        return "Welcome! Let us know if you have any questions.";
    }

    const days = Math.floor((now - lastVisit) / MS_PER_DAY);

    if (days < 1) {
        return "Back so soon! Awesome!";
    }

    return `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
}

visitMessage.textContent = getVisitMessage();
visitClose.addEventListener("click", () => {
    visitBanner.hidden = true;
});
