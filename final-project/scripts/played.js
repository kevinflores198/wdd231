import { getPlayedGames } from "./data.mjs";
import { playedCard, playedDetails } from "./templates.mjs";
import { setupCatalog } from "./catalog.mjs";

const message = document.querySelector("#list-message");

async function init() {
    try {
        const games = await getPlayedGames();

        setupCatalog({
            games,
            storageKey: "kevoplays-played-saved",
            card: (game, isSaved) => playedCard(game, isSaved),
            details: playedDetails,
            checkboxFilter: (game) => game.topPick,
            label: "played games"
        });
    } catch (error) {
        message.textContent = "Sorry, the played games could not be loaded. Please try again later.";
        console.error(error);
    }
}

init();
