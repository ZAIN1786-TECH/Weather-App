const searchArea = document.querySelector(".Search");
const searchBTN = document.querySelector("#Searchbtn");

const tempField = document.querySelector("#temp p");
const timeLocation = document.querySelector("#time-location");
const weatherCond = document.querySelector("#weather-cond");

let target = "Bahawalpur";

// Fetch weather data
const fetchWeather = async (Targetlocation) => {
  try {
    let url = `https://api.weatherapi.com/v1/current.json?key=fdf3720da0d64541947122843252108&q=${Targetlocation}&aqi=no`;
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error("Location not found");
    }

    const data = await res.json();
    console.log(data);

    // Extract required values
    let locationName = data.location.name;
    let time = data.location.localtime;
    let temp = data.current.temp_c;
    let cond = data.current.condition.text;

    // Update UI
    updateDOM(locationName, time, temp, cond);
  } catch (error) {
    alert(error.message);
  }
};

// Update the DOM
function updateDOM(locationName, time, temp, cond) {
  tempField.textContent = `${temp}°C`;
  const [date, currentTime] = time.split(" ");
  const dayName = new Date(date).toLocaleDateString("en-US", { weekday: "long" });

  timeLocation.innerHTML = `
    <p>${locationName}</p>
    <p>${currentTime} - ${dayName} ${date}</p>
  `;

  weatherCond.innerHTML = `
    <p>${cond}</p>
  `;
}

// Search button click event
searchBTN.addEventListener("click", (e) => {
  e.preventDefault();
  target = searchArea.value.trim();
  if (target) {
    fetchWeather(target);
  }
});

// Load default location on start
fetchWeather(target);
