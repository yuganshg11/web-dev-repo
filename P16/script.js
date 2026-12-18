// P16 - JavaScript string functions

// Convert a name into normal title case.
function formatName(name) {
    return name
        .trim()
        .replace(/\s+/g, " ")
        .toLowerCase()
        .replace(/\b\w/g, letter => letter.toUpperCase());
}

// Make a title suitable for use in a URL.
function createSlug(title) {
    return title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

// Keep the text within the given character limit.
function truncateText(text, limit) {
    const cleanText = text.trim();

    if (cleanText.length <= limit) {
        return cleanText;
    }

    return `${cleanText.slice(0, limit).trimEnd()}...`;
}

// Hide most of the username in an email address.
function maskEmail(email) {
    const cleanEmail = email.trim();
    const atPosition = cleanEmail.indexOf("@");

    if (atPosition <= 0 || atPosition === cleanEmail.length - 1) {
        return "Please enter a valid email address.";
    }

    const username = cleanEmail.slice(0, atPosition);
    const domain = cleanEmail.slice(atPosition + 1);

    if (!domain.includes(".")) {
        return "Please enter a valid email address.";
    }

    const firstLetter = username.charAt(0);
    const hiddenPart = "*".repeat(Math.max(username.length - 1, 3));

    return `${firstLetter}${hiddenPart}@${domain}`;
}

// Connect the functions to the buttons on the page.
document.getElementById("nameButton").addEventListener("click", function () {
    const name = document.getElementById("nameInput").value;
    const result = formatName(name);

    document.getElementById("nameResult").textContent =
        result || "Please enter a name.";
});

document.getElementById("slugButton").addEventListener("click", function () {
    const title = document.getElementById("slugInput").value;
    const result = createSlug(title);

    document.getElementById("slugResult").textContent =
        result || "Please enter a title.";
});

document.getElementById("truncateButton").addEventListener("click", function () {
    const text = document.getElementById("textInput").value;
    const limit = Number(document.getElementById("limitInput").value);
    const resultBox = document.getElementById("truncateResult");

    if (!Number.isInteger(limit) || limit < 1) {
        resultBox.textContent = "Please enter a character limit greater than 0.";
        return;
    }

    resultBox.textContent = truncateText(text, limit);
});

document.getElementById("emailButton").addEventListener("click", function () {
    const email = document.getElementById("emailInput").value;
    document.getElementById("emailResult").textContent = maskEmail(email);
});
