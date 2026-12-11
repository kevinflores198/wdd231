export async function getGames() {
    const response = await fetch("data/games.json");
    return await response.json();
}

export async function getWishlist() {
    const response = await fetch("https://www.freetogame.com/api/games?sort-by=release-date");
    const data = await response.json();
    return data.slice(0, 15);
}
