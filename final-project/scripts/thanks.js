// Show the form data sent to this page with URLSearchParams
const params = new URLSearchParams(window.location.search);
const summary = document.querySelector("#summary");
const message = document.querySelector("#summary-message");

const fields = [
    { label: "Name", value: params.get("name") },
    { label: "Email", value: params.get("email") },
    { label: "Recommended game", value: params.get("game") },
    { label: "Genre", value: params.get("genre") },
    { label: "Why should I play it?", value: params.get("reason") },
    { label: "Sent on", value: params.get("timestamp") ? new Date(params.get("timestamp")).toLocaleString("en-US", { dateStyle: "long", timeStyle: "short" }) : "" }
];

const filled = fields.filter((field) => field.value);

if (filled.length === 0) {
    message.textContent = "There is no recommendation to show. Please fill in the form on the home page first.";
} else {
    summary.innerHTML = filled.map((field) => `<dt>${field.label}</dt><dd></dd>`).join("");
    // Insert the values as text so user input is never read as HTML
    summary.querySelectorAll("dd").forEach((detail, index) => {
        detail.textContent = filled[index].value;
    });
}
