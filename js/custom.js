const Apikey = "";


async function fetchWeather(city) {


    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${Apikey}`;


    let response = await fetch(apiUrl)
    let data = await response.json()

    console.log(data);
    document.querySelector(".temperature").innerHTML = Math.round(data.main.temp) + "&deg;C";

    document.querySelector(".city-name").innerHTML = data.name;

    document.querySelector(".description").innerHTML = data.weather[0].description;

    document.querySelector(".high-low").innerHTML = "High: " + Math.round(data.main.temp_max) +
    "&deg;C - Low: " + Math.round(data.main.temp_min) + "&deg;C";
}

fetchWeather("owerri");

document.querySelector(".search-button").addEventListener("click", function () {
    const city = document.querySelector(".search-input").value;
    fetchWeather(city);
});


document.querySelector(".search-input").addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        fetchWeather(this.value);
    }
});