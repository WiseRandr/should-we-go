// Author: Mark O'Donnell
// Student number: n10022912

import { showForecast } from "./forecast.js";

// Get the HTML elements
const weatherForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const activityInput = document.getElementById("activity-select");
const dayInput = document.getElementById("day-select");
const searchError = document.getElementById("search-error");

// Listen for the form submission
weatherForm.addEventListener("submit", function (event) {
  // Stop the page from refreshing
  event.preventDefault();

  // Get the user's information
  const city = cityInput.value.trim();
  const activity = activityInput.value;
  const day = dayInput.value;

  // Check if the city is empty
  if (city == "") {
    searchError.textContent = "Please enter a city!";
    searchError.hidden = false;
    return;
  }

  showForecast({ city, activityId: activity, dayIndex: day });
});
