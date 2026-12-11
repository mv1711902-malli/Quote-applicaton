
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const generateBtn = document.getElementById("generateBtn");
const statusText = document.getElementById("status");
const historyList = document.getElementById("historyList");

// Generate a new quote
async function generateQuote() {

    generateBtn.disabled = true;
    generateBtn.textContent = "Loading...";
    statusText.textContent = "Fetching a new quote...";

    try {

        const response = await fetch("/api/quote");

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Unable to fetch quote.");
        }

        quoteText.textContent = data.quote;
        quoteAuthor.textContent = "— " + data.author;

        statusText.textContent = "New quote generated successfully!";

        loadHistory();

    } catch (error) {

        statusText.textContent = error.message;

    } finally {

        generateBtn.disabled = false;
        generateBtn.textContent = "✨ Generate New Quote";

    }
}


// Load quote history from database
async function loadHistory() {

    try {

        const response = await fetch("/api/history");

        if (!response.ok) {
            throw new Error("Unable to load history.");
        }

        const history = await response.json();

        historyList.innerHTML = "";

        if (history.length === 0) {

            historyList.innerHTML =
                '<p class="empty-message">No quotes available yet.</p>';

            return;
        }

        history.forEach(item => {

            const card = document.createElement("div");
            card.className = "history-item";

            const quote = document.createElement("p");
            quote.textContent = "“" + item.quote + "”";

            const author = document.createElement("h4");
            author.textContent = "— " + item.author;

            const date = document.createElement("small");
            date.textContent = new Date(item.created_at).toLocaleString();

            card.appendChild(quote);
            card.appendChild(author);
            card.appendChild(date);

            historyList.appendChild(card);

        });

    } catch (error) {

        historyList.textContent = error.message;

    }
}


// Copy quote
async function copyQuote() {

    const quote = quoteText.textContent;
    const author = quoteAuthor.textContent;

    try {

        await navigator.clipboard.writeText(
            quote + "\n" + author
        );

        statusText.textContent = "Quote copied successfully!";

    } catch (error) {

        statusText.textContent = "Unable to copy quote.";

    }
}


// Load previous history when page opens
document.addEventListener("DOMContentLoaded", loadHistory);