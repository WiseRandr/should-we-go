// Author: Ahmad Alsalkini
// Student number: n10041141

async function searchCity(city) {
  // receives the city name, async allows us to use await

  try {
    // runs the city search and checks for errors

const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`; // requests one matching city
    console.log(url); // prints the API address

    const response = await fetch(url); // sends a request and waits for the response

    if (!response.ok) { // checks if the API request was unsuccessful
      throw new Error("City search failed"); // stops the search and jumps to catch
    }

    const data = await response.json(); // converts JSON into JavaScript data

    if (!data.results || data.results.length === 0){ // checks if results are missing or empty
    throw new Error("City not found"); // stops the function because no city was found
}
    // checks if the city name matches the search
    // toLowerCase ignores capital letters and trim removes extra spaces at the ends
    if (data.results[0].name.toLowerCase() !== city.trim().toLowerCase()){
        throw new Error("City not found"); // stops the function if the names dont match
    }

    return data.results[0]; // returns the first city result if all checks pass
  } catch (error) { // receives any error that happened inside try
    console.log(error.message); // prints the reason for the error in the console
    throw error; // sends the error back to the function that called searchCity
  }
}

async function getForecast(latitude, longitude) {
  // receives latitude and longitude to find the weather for that location

  try {
    // runs the weather request and checks for errors

// requests daily temperature, precipitation, wind speed, humidity and UV index
const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,relative_humidity_2m_mean,uv_index_max&timezone=auto`;

    const response = await fetch(url); // sends a request and waits for the weather response

    if (!response.ok) { // checks if the weather request was unsuccessful
      throw new Error("Forecast request failed"); // stops the function and jumps to catch
    }

    const data = await response.json(); // converts JSON into JavaScript data

    console.log("----- weather forecast -----"); // prints the forecast heading
    console.log(data.daily); // prints the original daily weather data

    // normalizing the weather data for each forecast day
    // map creates a new array containing an object for each day
    // day is the current date and i is its index
    const weather = data.daily.time.map((day, i) => ({
      date: day, // stores the date
      maxTemp: data.daily.temperature_2m_max[i], // highest temperature for that day
      minTemp: data.daily.temperature_2m_min[i], // lowest temperature for that day
      rainChance: data.daily.precipitation_probability_max[i], // chance of precipitation
      windSpeed: data.daily.wind_speed_10m_max[i], // highest wind speed
      humidity: data.daily.relative_humidity_2m_mean[i], // average daily humidity
      uvIndex: data.daily.uv_index_max[i] // highest daily UV index
    }));

    console.log("----- normalized data -----"); // prints the normalized data heading
    console.log(weather); // prints the weather data after organizing it
    return weather; // returns the forecasts so other functions can use them
  } catch (error) { // receives any error that happened during the forecast request
    console.log(error.message); // prints the reason why the request failed
    throw error; // sends the error back to the function that called getForecast
  }
}

// testing the city search and weather forecast
// console.log("----- city search -----");

// const cityData = await searchCity("Toronto"); // searches for Toronto and stores the returned city data

// console.log("City:",cityData.name); // prints city name
// console.log("Latitude:",cityData.latitude); // prints latitude
// console.log("Longitude:",cityData.longitude); // prints longitude

// await getForecast(cityData.latitude,cityData.longitude); // uses the city coordinates to request the weather

export { searchCity, getForecast }; // allows other modules to import and use both functions