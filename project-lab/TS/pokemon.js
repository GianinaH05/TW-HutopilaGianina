async function getJSON(url) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000); // 5000 ms
    try {
        const response = await fetch(url, {
            signal: controller.signal
        });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        return await response.json();
    }
    finally {
        clearTimeout(timer);
    }
}
const statusEl = document.getElementById("status");
const resultsEl = document.getElementById("results");
function setStatus(text) {
    statusEl.textContent = text;
}
// Create a DOM card for one Pokémon
function createCard(item) {
    const card = document.createElement("div");
    card.className = "card";
    // Add the sprite image if available
    const spriteUrl = item.sprites.front_default;
    if (spriteUrl) {
        const img = document.createElement("img");
        img.src = spriteUrl;
        img.alt = `${item.name} sprite`;
        card.appendChild(img);
    }
    const title = document.createElement("h3");
    // Capitalize first letter and show Pokédex ID
    const formattedName = item.name.charAt(0).toUpperCase() + item.name.slice(1);
    title.textContent = `#${item.id} ${formattedName}`;
    const detail = document.createElement("p");
    // Join all types (e.g., "fire" or "grass, poison")
    const typeNames = item.types.map(t => t.type.name).join(", ");
    detail.textContent = `Type: ${typeNames}`;
    card.appendChild(title);
    card.appendChild(detail);
    return card;
}
function render(items) {
    resultsEl.innerHTML = "";
    if (items.length === 0) {
        setStatus("No results found.");
        return;
    }
    items.forEach(item => resultsEl.appendChild(createCard(item)));
    setStatus(`Loaded ${items.length} result(s).`);
}
const searchForm = document.getElementById("searchForm");
const queryInput = document.getElementById("queryInput");
const searchBtn = document.getElementById("searchBtn");
// PokeAPI expects lowercase names/IDs directly in the path
function buildURL(query) {
    const BASE_URL = "https://pokeapi.co/api/v2/pokemon/";
    return `${BASE_URL}${encodeURIComponent(query.toLowerCase())}`;
}
async function search() {
    const query = queryInput.value.trim();
    if (!query) {
        setStatus("Please enter a Pokémon name or ID.");
        return;
    }
    searchBtn.disabled = true;
    setStatus("Loading...");
    resultsEl.innerHTML = "";
    try {
        const data = await getJSON(buildURL(query));
        // PokeAPI returns a single object, so wrap it in an array for render()
        const items = [data];
        render(items);
        localStorage.setItem("lastQuery", query);
    }
    catch (err) {
        const msg = err instanceof Error ? err.message : "Unknown error";
        if (msg === "HTTP 404") {
            setStatus(`No Pokémon found matching "${query}".`);
        }
        else {
            setStatus(`Load failed: ${msg}`);
        }
    }
    finally {
        searchBtn.disabled = false;
    }
}
searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    search();
});
window.addEventListener("DOMContentLoaded", () => {
    const lastQuery = localStorage.getItem("lastQuery");
    if (lastQuery) {
        queryInput.value = lastQuery;
        // search();
    }
});
export {};
