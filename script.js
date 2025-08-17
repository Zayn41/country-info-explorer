const searchForm = document.querySelector("#search-form");
const userInput = document.querySelector("#user-input");
const searchBtn = document.querySelector("#search-btn");
const loaderBox = document.querySelector("#loader-box");
const resultContainer = document.querySelector("#result-container");

userInput.addEventListener("input", () => {
    const country = userInput.value.trim();
    searchBtn.disabled = country === "";
});

searchForm.addEventListener("submit", async (evt) => {
    evt.preventDefault();
    const country = userInput.value.trim();
    if(!country) {
        return;
    }

    const url = `https://restcountries.com/v3.1/name/${country}?fullText=true`;
    resultContainer.innerHTML = "";
    loaderBox.style.display = "flex";
  
    try {
        const response = await fetch(url);
        if(response.status !== 200) {
            throw new Error("country not found!");
        }

        const data = await response.json();
        showInfo(data[0]);
    } catch(error) {
        showError(error.message);
    } finally {
        loaderBox.style.display = "none";
    }

    userInput.value = "";
    userInput.focus();
});

const showInfo = (data) => {
    const contentBox = document.createElement("div");
    contentBox.className = "content-box";
    resultContainer.appendChild(contentBox);

    const imageBox = document.createElement("div");
    imageBox.className = "image-box";
    contentBox.appendChild(imageBox);

    const imageDiv = document.createElement("div");
    imageDiv.className = "image-div";
    imageBox.appendChild(imageDiv);

    const img = document.createElement("img");
    img.className = "country-image";
    img.src = data.flags.png;
    img.alt = `${data.name.common} flag`;
    imageDiv.appendChild(img);

    const countryName = document.createElement("div");
    countryName.className = "country-name";
    countryName.textContent = data.name.common;
    imageBox.appendChild(countryName);

    const details = document.createElement("div");
    details.className = "details";
    contentBox.appendChild(details);

    const commonName = document.createElement("p");
    commonName.innerHTML = `<strong>Country: </strong> ${data.name.common} (${data.name.official})`;

    const capital = document.createElement("p");
    capital.innerHTML = `<strong>Capital: </strong> ${data.capital?.[0] || "N/A"}`;

    const region = document.createElement("p");
    region.innerHTML = `<strong>Region: </strong> ${data.region || "N/A"} (${data.subregion || "N/A"})`;

    const population = document.createElement("p");
    population.innerHTML = `<strong>Population: </strong> ${data.population.toLocaleString()}`;

    const area = document.createElement("p");
    area.innerHTML = `<strong>Area: </strong> ${data.area.toLocaleString()} km²`;

    const languages = document.createElement("p");
    languages.innerHTML = `<strong>Languages: </strong> ${data.languages ? Object.values(data.languages).join(", ") : "N/A"}`;

    const currency = document.createElement("p");
    currency.innerHTML = `<strong>Currency: </strong> ${
        data.currencies ? Object.values(data.currencies).map(c => `${c.name} (${c.symbol})`).join(", ") : "N/A"
    }`;

    details.append(commonName, capital, region, population, area, languages, currency);

};

const showError = (message) => {
    resultContainer.innerHTML = "";
    const errorMsg = document.createElement("p");
    errorMsg.className = "error-msg";
    errorMsg.textContent = message;
    resultContainer.appendChild(errorMsg);
};
