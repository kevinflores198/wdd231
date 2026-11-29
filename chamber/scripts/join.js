const timestamp = document.getElementById("timestamp");
const modalButtons = document.querySelectorAll("[data-modal]");
const dialogs = document.querySelectorAll("dialog");

// Date and time when the form was loaded
timestamp.value = new Date().toISOString();

modalButtons.forEach((button) => {
    button.addEventListener("click", () => {
        document.getElementById(button.dataset.modal).showModal();
    });
});

dialogs.forEach((dialog) => {
    dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());

    // Close the modal when the user clicks the dark area behind it
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
});
