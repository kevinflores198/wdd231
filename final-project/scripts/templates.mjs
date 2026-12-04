// HTML templates built with template literals
function saveButton(id, title, isSaved) {
    return `
        <button class="save-button" type="button" data-save="${id}" aria-pressed="${isSaved}">
            ${isSaved ? "Saved" : "Save"}<span class="visually-hidden"> ${title}</span>
        </button>`;
}

function detailsButton(id, title) {
    return `
        <button class="details-button" type="button" data-details="${id}">
            View details<span class="visually-hidden"> of ${title}</span> &rarr;
        </button>`;
}

export function stars(rating) {
    return `
        <p class="stars">
            <span aria-hidden="true">${"★".repeat(rating)}${"☆".repeat(5 - rating)}</span>
            <span class="visually-hidden">Rating: ${rating} out of 5 stars</span>
        </p>`;
}

export function playedCard(game, isSaved, heading = "h2") {
    return `
        <article class="game-card">
            <img class="cover-photo" src="${game.image}" alt="Cover art of ${game.title}" width="460" height="215" loading="lazy">
            <div class="card-body">
                <div class="card-title">
                    <${heading}>${game.title}</${heading}>
                    ${game.topPick ? `<span class="badge">&#9733; Top pick</span>` : ""}
                </div>
                <p class="meta">${game.genre} · ${game.hours} hours</p>
                ${stars(game.rating)}
                <div class="card-actions">
                    ${detailsButton(game.id, game.title)}
                    ${saveButton(game.id, game.title, isSaved)}
                </div>
            </div>
        </article>`;
}

export function wishCard(game, isSaved) {
    return `
        <article class="game-card">
            <img src="${game.thumbnail}" alt="Cover art of ${game.title}" width="365" height="206" loading="lazy">
            <div class="card-body">
                <h2>${game.title}</h2>
                <p class="meta">${game.genre} · ${game.release_date}</p>
                <p class="publisher">${game.publisher}</p>
                <div class="card-actions">
                    ${detailsButton(game.id, game.title)}
                    ${saveButton(game.id, game.title, isSaved)}
                </div>
            </div>
        </article>`;
}

export function playedDetails(game) {
    return `
        <h2 id="dialog-title">${game.title}</h2>
        <img class="cover-photo" src="${game.image}" alt="Cover art of ${game.title}" width="460" height="215">
        <p class="meta">${game.genre} · ${game.hours} hours played</p>
        ${stars(game.rating)}
        <h3>Story mode</h3>
        <p>${game.story}</p>
        <h3>Online mode</h3>
        <p>${game.online}</p>`;
}

export function wishDetails(game) {
    return `
        <h2 id="dialog-title">${game.title}</h2>
        <img src="${game.thumbnail}" alt="Cover art of ${game.title}" width="365" height="206">
        <p>${game.short_description}</p>
        <dl class="facts">
            <dt>Genre</dt><dd>${game.genre}</dd>
            <dt>Platform</dt><dd>${game.platform}</dd>
            <dt>Publisher</dt><dd>${game.publisher}</dd>
            <dt>Release date</dt><dd>${game.release_date}</dd>
        </dl>
        <p><a href="${game.freetogame_profile_url}" target="_blank" rel="noopener">See it on FreeToGame</a></p>`;
}
