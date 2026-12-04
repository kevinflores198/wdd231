import { getPlayedGames } from "./data.mjs";
import { playedCard, playedDetails } from "./templates.mjs";
import { getSaved, toggleSaved } from "./storage.mjs";
import { openModal } from "./modal.mjs";

const list = document.querySelector("#top-picks");
const message = document.querySelector("#list-message");
const STORAGE_KEY = "kevoplays-played-saved";

async function init() {
    try {
        const games = await getPlayedGames();
        const topPicks = games.filter((game) => game.topPick).slice(0, 3);

        const render = () => {
            const saved = getSaved(STORAGE_KEY);
            list.innerHTML = topPicks.map((game) => playedCard(game, saved.includes(game.id), "h3")).join("");
        };

        list.addEventListener("click", (event) => {
            const saveButton = event.target.closest("[data-save]");
            const detailsButton = event.target.closest("[data-details]");

            if (saveButton) {
                toggleSaved(STORAGE_KEY, saveButton.dataset.save);
                render();
                list.querySelector(`[data-save="${saveButton.dataset.save}"]`).focus();
            }

            if (detailsButton) {
                openModal(playedDetails(topPicks.find((game) => game.id === detailsButton.dataset.details)));
            }
        });

        render();
    } catch (error) {
        message.textContent = "Sorry, the top picks could not be loaded right now.";
        console.error(error);
    }
}

document.querySelector("#timestamp").value = new Date().toISOString();
init();
