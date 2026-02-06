const BASE_URL = "https://pokeapi.co/api/v2/";
const pageSize = 20;

const sessionState = sessionStorage.getItem("state");
const state = JSON.parse(sessionState) ?? {};

let endpoint = state.endpoint ?? "pokemon";
let query = state.query ?? "";
let offset = state.offset ?? 0;

const endpointSelect = document.getElementById("endpoint-select");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search");

endpointSelect.value = state.endpoint ?? "pokemon";

const endpointPageMap = {
    "pokemon": "pokemon/pokemon.html",
    "berry": "berry/berry.html"
};

function renderElements(elements) {
    const display = document.getElementById("display");
    display.replaceChildren();
    for (let i = 0; i < elements.length; i++) {
        let element = elements[i];
        const card = document.createElement("a");
        let id;

        if(element.url) {
            let splittedUrl = element.url.split('/');
            id = splittedUrl[splittedUrl.length - 2]
        } else {
            id = element.id;
        }
        
        card.classList.add("card");
        card.innerHTML = `
        <h2 class="id">${id}</h2>
        <h3 class="name">${element.name}</h3>`;

        card.addEventListener("click", (e) => {
            e.preventDefault();

            const apiURL = `${BASE_URL}${endpoint}/${id}`;
            const params = new URLSearchParams({
                src: apiURL
            });

            sessionStorage.setItem("state", JSON.stringify({endpoint, query, offset}));

            window.location.href = `${endpointPageMap[endpoint]}?${params.toString()}`;
        }); 

        display.appendChild(card);
    }
}

function renderPagination({ previous, next }) {
    const previousButton = document.getElementById("prev");
    const nextButton = document.getElementById("next");

    if(previous) {
        previousParams = new URLSearchParams(new URL(previous).search);
        previousParams.set("limit", pageSize);
        previous = `${BASE_URL}${endpoint}/?${previousParams.toString()}`;
    }
    
    if(next) {
        nextParams = new URLSearchParams(new URL(next).search);
        nextParams.set("limit", pageSize);
        next = `${BASE_URL}${endpoint}/?${nextParams.toString()}`;
    }

    previousButton.onclick = async () => {
        await loadElements(previous);
        offset -= pageSize;
    };

    nextButton.onclick = async () => {
        await loadElements(next);
        offset += pageSize;
    };

    previousButton.style.display = previous == null ? "none" : "block";
    nextButton.style.display = next == null ? "none" : "block";
}

async function loadElements(url = `${BASE_URL}${endpoint}/${query}/?offset=${offset}&limit=${pageSize}`) {
    const data = await getData(url);

    if (data) {
        renderElements(data.results ? data.results : [data]);
        renderPagination({ previous, next } = data);
    }
}

window.addEventListener("DOMContentLoaded", async () => {
    loadElements();
});

endpointSelect.addEventListener("change", async () => {
    endpoint = endpointSelect.value;
    offset = 0;
    query = "";
    loadElements();
});

searchForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    endpoint = endpointSelect.value;
    query = searchInput.value;
    loadElements();
    searchInput.value = "";
});