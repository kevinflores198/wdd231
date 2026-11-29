const params = new URLSearchParams(window.location.search);
const summary = document.getElementById("summary");
const summaryMessage = document.getElementById("summary-message");

const levelNames = { np: "NP Membership", bronze: "Bronze Membership", silver: "Silver Membership", gold: "Gold Membership" };

function formatDate(isoText) {
    const date = new Date(isoText);

    if (Number.isNaN(date.getTime())) {
        return isoText;
    }

    return date.toLocaleString("en-US", { dateStyle: "long", timeStyle: "short" });
}

const fields = [
    { label: "First name", value: params.get("fname") },
    { label: "Last name", value: params.get("lname") },
    { label: "Email", value: params.get("email") },
    { label: "Mobile phone", value: params.get("phone") },
    { label: "Business or organization", value: params.get("business") },
    { label: "Membership level", value: levelNames[params.get("level")] },
    { label: "Application date", value: params.get("timestamp") ? formatDate(params.get("timestamp")) : null }
];

const filledFields = fields.filter((field) => field.value);

if (filledFields.length === 0) {
    summaryMessage.textContent = "There is no application information to show. Please fill in the membership form first.";
} else {
    filledFields.forEach((field) => {
        const term = document.createElement("dt");
        const detail = document.createElement("dd");

        term.textContent = `${field.label}`;
        detail.textContent = `${field.value}`;
        summary.append(term, detail);
    });
}
