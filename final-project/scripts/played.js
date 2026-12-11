import { getGames } from "./data.mjs";
import { displayGames } from "./cards.mjs";

const container = document.querySelector("#games");
let games = [];

async function loadGames() {
    try {
        games = await getGames();
        displayGames(games, container);
    } catch (error) {
        container.innerHTML = "<p>Sorry, the games could not be loaded.</p>";
    }
}

loadGames();

document.querySelector("#all-btn").addEventListener("click", () => {
    displayGames(games, container);
});

document.querySelector("#top-btn").addEventListener("click", () => {
    displayGames(games.filter((game) => game.topPick), container);
});

document.querySelector("#hours-btn").addEventListener("click", () => {
    const sorted = [...games].sort((a, b) => b.hours - a.hours);
    displayGames(sorted, container);
});
