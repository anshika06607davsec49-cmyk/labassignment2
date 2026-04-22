const apiKey = "https://api.openweathermap.org/data/3.0/onecall?lat={lat}&lon={lon}&exclude={part}&appid={API key}"

const input = document.getElementById("cityInput");
const btn = document.getElementById("searchBtn");
const result = document.getElementById("weatherResult");
const historyList = document.getElementById("historyList");

console.log("Script started"); 


window.onload = function () {
    loadHistory();
};


btn.addEventListener("click", () => {
    const city = input.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    getWeather(city);
});


async function getWeather(city) {
    console.log("Fetching weather for:", city);

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        console.log("Before fetch"); 

        const response = await fetch(url);

        console.log("After fetch (waiting for response)");

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        console.log("Data received:", data);

        displayWeather(data);
        saveToHistory(city);

    } catch (error) {
        console.log("Error occurred:", error);
        result.innerHTML = `<p style="color:red;">${error.message}</p>`;
    }
}


function displayWeather(data) {
    result.innerHTML = `
        <h2>${data.name}</h2>
        <p>Temperature: ${data.main.temp} °C</p>
        <p>Condition: ${data.weather[0].main}</p>
    `;
}


function saveToHistory(city) {
    let history = JSON.parse(localStorage.getItem("cities")) || [];

    if (!history.includes(city)) {
        history.push(city);
        localStorage.setItem("cities", JSON.stringify(history));
    }

    loadHistory();
}


function loadHistory() {
    historyList.innerHTML = "";

    let history = JSON.parse(localStorage.getItem("cities")) || [];

    history.forEach(city => {
        let li = document.createElement("li");
        li.textContent = city;

        li.addEventListener("click", () => {
            getWeather(city);
        });

        historyList.appendChild(li);
    });
}