// Data sources: my played games (local JSON) and the FreeToGame API
const API_URL = "https://www.freetogame.com/api/games?sort-by=release-date";

async function fetchJson(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json();
}

export function getPlayedGames() {
    return fetchJson("data/games.json");
}

export async function getWishlistGames(amount = 24) {
    const games = await fetchJson(API_URL);
    return games.slice(0, amount);
}
