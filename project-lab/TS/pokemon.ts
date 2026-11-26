// API Card
// API Name: PokeAPI
// Base URL: https://pokeapi.co/api/v2
// Endpoint used: /pokemon/{name}
// HTTP method: GET
// Status code seen: 200
// Fields used: id, name, types[].type.name, sprites.front_default
export {};
interface PokemonTypeSlot {
    slot: number;
    type: {
        name: string;
        url: string;
    };
}

interface PokemonSprites {
    front_default: string | null;
    other?: {
        "official-artwork"?: {
            front_default: string | null;
        };
    };
}

interface Pokemon {
    id: number;
    name: string;
    types: PokemonTypeSlot[];
    sprites: PokemonSprites;
}

async function getJSON<T>(url: string): Promise<T> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000); // 5000 ms
    try {
        const response = await fetch(url, {
            signal: controller.signal
        });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        return await response.json() as T;
    } finally {
        clearTimeout(timer);
    }
}

const statusEl = document.getElementById("status") as HTMLParagraphElement;
const resultsEl = document.getElementById("results") as HTMLDivElement;

function setStatus(text: string): void {
    statusEl.textContent = text;
}

// Create a DOM card for one Pokémon
function createCard(item: Pokemon): HTMLElement {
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

function render(items: Pokemon[]): void {
    resultsEl.innerHTML = "";
    if (items.length === 0) {
        setStatus("No results found.");
        return;
    }
    items.forEach(item => resultsEl.appendChild(createCard(item)));
    setStatus(`Loaded ${items.length} result(s).`);
}

const searchForm = document.getElementById("searchForm") as HTMLFormElement;
const queryInput = document.getElementById("queryInput") as HTMLInputElement;
const searchBtn = document.getElementById("searchBtn") as HTMLButtonElement;

// PokeAPI expects lowercase names/IDs directly in the path
function buildURL(query: string): string {
    const BASE_URL = "https://pokeapi.co/api/v2/pokemon/";
    return `${BASE_URL}${encodeURIComponent(query.toLowerCase())}`;
}

async function search(): Promise<void> {
    const query = queryInput.value.trim();
    if (!query) {
        setStatus("Please enter a Pokémon name or ID.");
        return;
    }

    searchBtn.disabled = true;
    setStatus("Loading...");
    resultsEl.innerHTML = "";

    try {
        const data = await getJSON<Pokemon>(buildURL(query));
        // PokeAPI returns a single object, so wrap it in an array for render()
        const items: Pokemon[] = [data];
        render(items);
        localStorage.setItem("lastQuery", query);
    } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Unknown error";
        if (msg === "HTTP 404") {
            setStatus(`No Pokémon found matching "${query}".`);
        } else {
            setStatus(`Load failed: ${msg}`);
        }
    } finally {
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