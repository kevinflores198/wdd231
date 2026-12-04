// Shared code for every page: menu, wayfinding, and footer dates
const menuButton = document.querySelector("#menu-button");
const siteNav = document.querySelector("#site-nav");

menuButton.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

// Wayfinding: mark the link of the current page
const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll("#site-nav a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
        link.setAttribute("aria-current", "page");
    }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector("#last-modified").textContent = `Last modified: ${document.lastModified}`;
