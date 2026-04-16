const apiKey = "YOUR_API_KEY";
const city = "Aurangabad";

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

fetch(url)
  .then(response => response.json())
  .then(data => {
      alert("Temperature: " + data.main.temp + "°C");
  })
  .catch(error => {
      alert("Error: " + error);
  });