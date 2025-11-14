

const input = document.querySelector('#search');
const btn = document.querySelector('#search-btn');
const city = document.querySelector('#city');
const temp = document.querySelector('#temp');
const wind_speed = document.querySelector('#wind');
const humidity = document.querySelector('#humidity');
const status_img = document.querySelector('#status_img');

const apiUrl = "https://api.openweathermap.org/data/2.5/weather?q=egypt&appid=6ce8783fc6892e9c50eb8af235b118a0&units=metric"

btn.addEventListener('click', () => {

})

async function checkweather(search) {

    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=6ce8783fc6892e9c50eb8af235b118a0&units=metric`);

    var data = await response.json();

    console.log(data);

    if (data.cod == "404") {
        city.innerHTML = "city not found";
    }

    const weather = data.weather[0].main;

    if (weather == "Rain" || weather == "Thunderstorm" || weather == "Clouds") {
        status_img.src = "img/3.png"
    } else {
        status_img.src = "img/5.png"
    }

    city.innerHTML = data.name;

    temp.innerHTML = Math.round(data.main.temp) + "°C";
    wind_speed.innerHTML = data.wind.speed + "Km/h"
    humidity.innerHTML = data.main.humidity + "%";


}

btn.addEventListener('click', () => {
    if (input.value == "") {
        city.innerHTML = "enter city name";
    } else {
        checkweather(input.value);
    }
});

input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        if (input.value == "") {
            city.innerHTML = "enter city name";
        } else {
            checkweather(input.value);
        }
    }
});
