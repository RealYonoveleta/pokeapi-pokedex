const params = new URLSearchParams(window.location.search);
const apiURL = params.get("src");

// DOM
const title = document.getElementById("title");

const pokemonSprite = document.getElementById("pic");
const pokemonCry = document.getElementById("cry");

const pokemonInfo = document.getElementById("info");
const pokemonName = document.getElementById("name");

const pokemonTypes = document.getElementById("types");

const pokemonBody = document.getElementById("body");
const pokemonHeight = document.getElementById("height");
const pokemonWeight = document.getElementById("weight");

const pokemontStats = document.getElementById("stats");

const pokemonEncounters = document.getElementById("encounters");

// -------------------------------------------------

const typeMap = {
    "normal": "#A8A77A",
    "fire": "#EE8130",
    "water": "#6390F0",
    "electric": "#F7D02C",
    "grass": "#7AC74C",
    "ice": "#96D9D6",
    "fighting": "#C22E28",
    "poison": "#A33EA1",
    "ground": "#E2BF65",
    "flying": "#A98FF3",
    "psychic": "#F95587",
    "bug": "#A6B91A",
    "rock": "#B6A136",
    "ghost": "#735797",
    "dragon": "#6F35FC",
    "dark": "#705746",
    "steel": "#B7B7CE",
    "fairy": "#D685AD"
}

const statLabelMap = {
    "hp": "HP",
    "attack": "Attack",
    "defense": "Defense",
    "special-attack": "Sp.Attack",
    "special-defense": "Sp.Defense",
    "speed": "Speed"
};

function renderTypes(types) {
    for (let i = 0; i < types.length; i++) {
        let type = types[i];

        let typeElement = document.createElement("span");
        typeElement.classList.add("type");
        typeElement.textContent = type.type.name;
        typeElement.style.backgroundColor = typeMap[type.type.name];

        pokemonTypes.appendChild(typeElement);
    }
}

function renderStats(stats) {
    for (let i = 0; i < stats.length; i++) {
        let stat = stats[i];

        let statElement = document.createElement("div");
        statElement.classList.add("stat");
        statElement.id = stat.stat.name;

        let statLabel = document.createElement("span");
        statLabel.classList.add("label");
        statLabel.textContent = statLabelMap[stat.stat.name];

        let statValue = document.createElement("span");
        statValue.classList.add("value");
        statValue.textContent = stat.base_stat;

        statElement.appendChild(statLabel);
        statElement.appendChild(statValue);

        pokemontStats.appendChild(statElement);
    }
}

function renderPokemon(pokemonData) {
    title.textContent = pokemonData.name.charAt(0).toUpperCase() + pokemonData.name.slice(1);

    pokemonSprite.src = pokemonData.sprites.other["official-artwork"].front_default ??
        pokemonData.sprites["front_default"] ??
        "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/e57c0ca5-c162-43e7-b0dc-40f215c30321/dg60lg7-e41bb0aa-053e-4471-8443-ff3fd9fa2e26.gif/v1/fill/w_480,h_480/missingno_sprite_by_retronc_dg60lg7-fullview.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NDgwIiwicGF0aCI6Ii9mL2U1N2MwY2E1LWMxNjItNDNlNy1iMGRjLTQwZjIxNWMzMDMyMS9kZzYwbGc3LWU0MWJiMGFhLTA1M2UtNDQ3MS04NDQzLWZmM2ZkOWZhMmUyNi5naWYiLCJ3aWR0aCI6Ijw9NDgwIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmltYWdlLm9wZXJhdGlvbnMiXX0.BLDxd02F4bEtJFGKpo40XLpEHBmlZwpEuhHFwU5eJqc";

    pokemonName.textContent = pokemonData.name;
    renderTypes(pokemonData.types);
    pokemonHeight.textContent = `Height: ${pokemonData.height / 10}m`;
    pokemonWeight.textContent = `Weight: ${pokemonData.weight / 10}kg`;
    renderStats(pokemonData.stats);
    renderEncounters(pokemonData);

    pokemonCry.src = pokemonData.cries.latest;
}

async function renderEncounters(pokemonData) {
    const encounters = await getEncounters(pokemonData);

    if (encounters.length === 0) {
        let noEncountersElement = document.createElement("span");
        noEncountersElement.id = "noEncounters";
        noEncountersElement.textContent = "Can't be encountered";

        pokemonEncounters.appendChild(noEncountersElement);
        return;
    }

    for (let i = 0; i < encounters.length; i++) {
        let encounter = encounters[i];

        let encounterElement = document.createElement("div");
        encounterElement.classList.add("encounter");

        let encounterLocation = document.createElement("span");
        encounterLocation.classList.add("location");

        let encounterLocationSplitted = encounter.location_area.name.split("-");
        let encounterLocationName = encounterLocationSplitted.join(" ");

        encounterLocation.textContent = encounterLocationName;

        encounterElement.appendChild(encounterLocation);

        pokemonEncounters.appendChild(encounterElement);
    }
}

async function getEncounters(pokemonData) {
    return await getData(pokemonData.location_area_encounters);
}

function playCry() {
    pokemonCry.currentTime = 0;
    pokemonCry.play();
}

async function load() {
    const pokemonData = await getData(apiURL);
    renderPokemon(pokemonData);
}

window.addEventListener("DOMContentLoaded", async () => {
    load();
});

pokemonSprite.addEventListener("click", () => {
    pokemonSprite.classList.remove("animatePop");
    void pokemonSprite.offsetWidth;
    pokemonSprite.classList.add("animatePop");
    playCry();
});

pokemonSprite.addEventListener("animationend", () => {
    pokemonSprite.classList.remove("animatePop");
});