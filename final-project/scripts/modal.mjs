// One accessible <dialog> per page, filled with the selected game
const dialog = document.querySelector("#details-dialog");
const dialogContent = document.querySelector("#dialog-content");

dialog.querySelector(".close-button").addEventListener("click", () => dialog.close());

// Close when the user clicks the dark backdrop
dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
        dialog.close();
    }
});

export function openModal(html) {
    dialogContent.innerHTML = html;
    dialog.showModal();
}
