const params = new URLSearchParams(window.location.search);

document.querySelector("#r-name").textContent = params.get("name");
document.querySelector("#r-email").textContent = params.get("email");
document.querySelector("#r-game").textContent = params.get("game");
document.querySelector("#r-genre").textContent = params.get("genre");
document.querySelector("#r-reason").textContent = params.get("reason");
document.querySelector("#r-date").textContent = params.get("timestamp");
