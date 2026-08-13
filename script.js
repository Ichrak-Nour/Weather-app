const weatherform = document.querySelector(".weatherform");
const cityInput = document.querySelector(".cityinput");
const card = document.querySelector(".card");
const apikey = "c20aab3df0b80cf03f31c604b20fe151";

weatherform.addEventListener("submit", async event => {
    event.preventDefault();
    const city = cityInput.value;
    if (city) {
        try {
            const weatherdata = await getweatherdata(city);
            displayweatherinfo(weatherdata);
        }
        catch (error) {
            console.error(error);
            displayerrors(error.message);
        }
    }
    else {
        displayerrors("Please enter a city!");
    }
});

async function getweatherdata(city) {
    const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;
    const response = await fetch(apiurl);
    if (!response.ok) {
        throw new Error("could not fetch this input");
    }
    else {
        return await response.json();
    }
}

function displayweatherinfo(data) {
    const { name: city, main: { temp, humidity }, weather: [{ description, id }] } = data;
    card.textContent = "";
    card.style.display = "flex";

    const citydisplay = document.createElement("h1");
    const tempdisplay = document.createElement("p");
    const humiditydis = document.createElement("p");
    const discription = document.createElement("p");
    const emoji = document.createElement("p");

    citydisplay.textContent = city;
    tempdisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
    humiditydis.textContent = `Humidity: ${humidity}%`;
    discription.textContent = description;
    emoji.textContent = getweatheremoji(id);

    card.appendChild(citydisplay);
    card.appendChild(tempdisplay);
    card.appendChild(humiditydis);
    card.appendChild(discription);
    card.appendChild(emoji);

    citydisplay.classList.add("Citydisplay");
    tempdisplay.classList.add("tempdisplay");
    humiditydis.classList.add("humiditydisplay");
    discription.classList.add("descriptiondisplay");
    emoji.classList.add("emoji");
}

function getweatheremoji(weatherid) {
    switch (true) {
        case (weatherid >= 200 && weatherid < 300):
            return "⛈️";
        case (weatherid >= 300 && weatherid < 400):
            return "🌧️";
        case (weatherid >= 500 && weatherid < 600):
            return "🌧️";
        case (weatherid >= 600 && weatherid < 700):
            return "🌨️";
        case (weatherid >= 700 && weatherid < 800):
            return "🍃";
        case (weatherid === 800):
            return "☀️";
        case (weatherid > 800 && weatherid < 810):
            return "☁️";
        default:
            return "❔";
    }
}

function displayerrors(message) {
    const errordisplay = document.createElement("p");
    errordisplay.textContent = message;
    errordisplay.classList.add("errordisplay");
    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errordisplay);
}