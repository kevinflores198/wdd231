import { getGames } from "./data.mjs";
import { displayGames } from "./cards.mjs";

const topPicks = document.querySelector("#top-picks");

async function loadTopPicks() {
    try {
        const games = await getGames();
        const best = games.filter((game) => game.topPick);
        displayGames(best.slice(0, 3), topPicks);
    } catch (error) {
        topPicks.innerHTML = "<p>Sorry, the games could not be loaded.</p>";
    }
}

loadTopPicks();

document.querySelector("#timestamp").value = new Date().toLocaleString();
