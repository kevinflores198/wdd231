import { getWishlistGames } from "./data.mjs";
import { wishCard, wishDetails } from "./templates.mjs";
import { setupCatalog } from "./catalog.mjs";

const message = document.querySelector("#list-message");

async function init() {
    try {
        const games = await getWishlistGames(24);

        setupCatalog({
            games,
            storageKey: "kevoplays-wishlist-saved",
            card: wishCard,
            details: wishDetails,
            checkboxFilter: (game, saved) => saved.includes(game.id),
            label: "games"
        });
    } catch (error) {
        message.textContent = "Sorry, the wishlist could not be loaded from FreeToGame. Please try again later.";
        console.error(error);
    }
}

init();
