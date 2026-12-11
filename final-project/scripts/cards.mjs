const dialog = document.querySelector("#game-dialog");
const dialogInfo = document.querySelector("#dialog-info");

export function displayGames(games, container) {
    container.innerHTML = "";

    games.forEach((game) => {
        const card = document.createElement("div");
        card.classList.add("card");

        let topPick = "";
        if (game.topPick) {
            topPick = `<p class="top">Top pick</p>`;
        }

        card.innerHTML = `
            <img src="${game.image}" alt="${game.title} cover" width="460" height="215" loading="lazy">
            <div class="card-info">
                <h2>${game.title}</h2>
                <p>${game.genre} | ${game.hours} hours</p>
                <p>Rating: <span class="stars">${"★".repeat(game.rating)}</span> ${game.rating}/5</p>
                ${topPick}
                <button>Details</button>
            </div>
        `;

        card.querySelector("button").addEventListener("click", () => {
            showDetails(game);
        });

        container.appendChild(card);
    });
}

function showDetails(game) {
    dialogInfo.innerHTML = `
        <h2>${game.title}</h2>
        <p><strong>Genre:</strong> ${game.genre}</p>
        <p><strong>Hours played:</strong> ${game.hours}</p>
        <p><strong>Rating:</strong> ${game.rating}/5</p>
        <h3>Story</h3>
        <p>${game.story}</p>
        <h3>Online</h3>
        <p>${game.online}</p>
    `;
    dialog.showModal();
}

document.querySelector("#close-btn").addEventListener("click", () => {
    dialog.close();
});
