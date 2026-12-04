// Saved games are kept in localStorage as a list of ids
export function getSaved(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

export function toggleSaved(key, id) {
    const saved = getSaved(key);
    const isSaved = saved.includes(id);
    const updated = isSaved ? saved.filter((savedId) => savedId !== id) : [...saved, id];

    localStorage.setItem(key, JSON.stringify(updated));
    return !isSaved;
}
