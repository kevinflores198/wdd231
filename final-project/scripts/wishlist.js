import { getWishlist } from "./data.mjs";

const container = document.querySelector("#wishlist");
const savedCount = document.querySelector("#saved-count");

let saved = JSON.parse(localStorage.getItem("savedGames")) || [];
savedCount.textContent = `Saved games: ${saved.length}`;

function displayWishlist(games) {
    games.forEach((game) => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${game.thumbnail}" alt="${game.title} cover" width="365" height="206" loading="lazy">
            <div class="card-info">
                <h2>${game.title}</h2>
                <p>${game.genre} | ${game.platform}</p>
                <p>Released: ${game.release_date}</p>
                <button>Save</button>
            </div>
        `;

        const button = card.querySelector("button");

        if (saved.includes(game.id)) {
            button.textContent = "Saved";
            button.classList.add("saved");
        }

        button.addEventListener("click", () => {
            if (saved.includes(game.id)) {
                saved = saved.filter((id) => id != game.id);
                button.textContent = "Save";
                button.classList.remove("saved");
            } else {
                saved.push(game.id);
                button.textContent = "Saved";
                button.classList.add("saved");
            }
            localStorage.setItem("savedGames", JSON.stringify(saved));
            savedCount.textContent = `Saved games: ${saved.length}`;
        });

        container.appendChild(card);
    });
}

async function loadWishlist() {
    try {
        const games = await getWishlist();
        displayWishlist(games);
    } catch (error) {
        container.innerHTML = "<p>Sorry, the wishlist could not be loaded.</p>";
    }
}

loadWishlist();
