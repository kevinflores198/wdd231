const menuBtn = document.querySelector("#menu-btn");
const nav = document.querySelector("#nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuBtn.classList.toggle("open");
});

document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#modified").textContent = "Last Modification: " + document.lastModified;
