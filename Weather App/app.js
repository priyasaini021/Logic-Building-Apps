const cityName = document.getElementById("cityInput");
const searchBtn = document.getElementById("getWheatherBtn");
const weatherInfo = document.querySelector(".resultWeather");
const place = document.getElementById("place");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const feelslike = document.getElementById("feelslike");
const tempmin = document.getElementById("temp_min");
const tempmax = document.getElementById("temp_max");
const humidity = document.getElementById("humidity");
const pressure = document.getElementById("pressure");
const resultBox = document.querySelector(".resultWeather");

searchBtn.addEventListener("click", function() {
    let city = cityName.value.trim();
    if(city === "") {
        alert("Please enter a city name");
    }
    else {
        const apiKey = "f596cb2e21cd422440b8ba6cebbb2bc4";
        const apiurl =  `//https://home.openweathermap.org/api_keys`;
        
        fetch(apiurl) 
            .then(response => response.json())
            .then(data => {
                console.log(data);

                place.innerText = data.name;

                temperature.innerText = "Temp:" + data.main.temp + "°C";

                description.innerText =  "des:" + data.weather[0].description;

                feelslike.innerText = " Feels Like: " + data.main.feels_like + " °C";

                tempmin.innerText = "⬇ Min Temp: " + data.main.temp_min + " °C";

                tempmax.innerText = "⬆ Max Temp: " + data.main.temp_max + " °C";

                humidity.innerText = " Humidity: " + data.main.humidity + "%";

                pressure.innerText = " Pressure: " + data.main.pressure + " hPa";

               resultBox.style.display = "block"; // show result 
                
            })
            .catch(error => {
                console.error("Error fetching weather data:", error);
                alert("Failed to fetch weather data. Please try again.");
            });
        }
    })
