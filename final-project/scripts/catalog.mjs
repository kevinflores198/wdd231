// Search, genre filter, checkbox filter, save buttons, and details for a list of games
import { getSaved, toggleSaved } from "./storage.mjs";
import { openModal } from "./modal.mjs";

export function setupCatalog({ games, storageKey, card, details, checkboxFilter, label }) {
    const list = document.querySelector("#game-list");
    const count = document.querySelector("#game-count");
    const search = document.querySelector("#search");
    const genre = document.querySelector("#genre");
    const checkbox = document.querySelector("#only-checkbox");

    // Fill the genre list with the genres found in the data
    const genres = [...new Set(games.map((game) => game.genre))].sort();
    genre.innerHTML += genres.map((name) => `<option value="${name}">${name}</option>`).join("");

    function render() {
        const saved = getSaved(storageKey);
        const text = search.value.trim().toLowerCase();

        const visible = games.filter((game) =>
            game.title.toLowerCase().includes(text)
            && (genre.value === "all" || game.genre === genre.value)
            && (!checkbox.checked || checkboxFilter(game, saved))
        );

        list.innerHTML = visible.map((game) => card(game, saved.includes(game.id))).join("");
        count.textContent = `Showing ${visible.length} of ${games.length} ${label}`;
    }

    list.addEventListener("click", (event) => {
        const saveButton = event.target.closest("[data-save]");
        const detailsButton = event.target.closest("[data-details]");

        if (saveButton) {
            const id = isNaN(saveButton.dataset.save) ? saveButton.dataset.save : Number(saveButton.dataset.save);
            toggleSaved(storageKey, id);
            render();
            list.querySelector(`[data-save="${id}"]`)?.focus();
        }

        if (detailsButton) {
            const game = games.find((item) => String(item.id) === detailsButton.dataset.details);
            openModal(details(game));
        }
    });

    [search, genre, checkbox].forEach((control) => control.addEventListener("input", render));
    render();
}
