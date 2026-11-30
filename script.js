// ---------- 1. DATA ----------
// sample weather data for each city (not live)
// every city has 5 days, every day has max, min, humidity, rain and weather
var delhi = [
  { max: 37, min: 24, humidity: 30, rain: 0,  weather: "sunny" },
  { max: 38, min: 25, humidity: 28, rain: 0,  weather: "sunny" },
  { max: 36, min: 24, humidity: 40, rain: 10, weather: "windy" },
  { max: 34, min: 25, humidity: 55, rain: 30, weather: "rain" },
  { max: 35, min: 25, humidity: 50, rain: 20, weather: "windy" }
];
var shimla = [
  { max: 8,  min: -3, humidity: 75, rain: 60, weather: "snow" },
  { max: 7,  min: -4, humidity: 80, rain: 70, weather: "snow" },
  { max: 11, min: -2, humidity: 60, rain: 20, weather: "sunny" },
  { max: 12, min: -1, humidity: 55, rain: 10, weather: "sunny" },
  { max: 9,  min: -2, humidity: 65, rain: 30, weather: "windy" }
];
var goa = [
  { max: 31, min: 25, humidity: 85, rain: 70, weather: "rain" },
  { max: 30, min: 24, humidity: 90, rain: 85, weather: "storm" },
  { max: 30, min: 25, humidity: 86, rain: 75, weather: "rain" },
  { max: 32, min: 26, humidity: 80, rain: 50, weather: "rain" },
  { max: 33, min: 26, humidity: 75, rain: 20, weather: "sunny" }
];
var dubai = [
  { max: 41, min: 30, humidity: 40, rain: 0, weather: "sunny" },
  { max: 42, min: 31, humidity: 38, rain: 0, weather: "sunny" },
  { max: 40, min: 30, humidity: 45, rain: 0, weather: "sunny" },
  { max: 41, min: 29, humidity: 50, rain: 0, weather: "windy" },
  { max: 42, min: 31, humidity: 42, rain: 0, weather: "sunny" }
];
var london = [
  { max: 12, min: 5, humidity: 80, rain: 60, weather: "rain" },
  { max: 11, min: 4, humidity: 75, rain: 50, weather: "windy" },
  { max: 13, min: 6, humidity: 70, rain: 30, weather: "rain" },
  { max: 10, min: 3, humidity: 72, rain: 20, weather: "sunny" },
  { max: 12, min: 5, humidity: 78, rain: 55, weather: "rain" }
];

var manali = [
  { max: 8,  min: -2, humidity: 72, rain: 55, weather: "snow" },
  { max: 7,  min: -3, humidity: 78, rain: 65, weather: "snow" },
  { max: 13, min: -1, humidity: 55, rain: 15, weather: "sunny" },
  { max: 14, min: 0,  humidity: 50, rain: 10, weather: "sunny" },
  { max: 10, min: -2, humidity: 62, rain: 30, weather: "windy" }
];


// ---------- 2. ICON ----------
// gives the icon and name for a weather type
function getIcon(weather) {
  if (weather == "sunny") {
    return "☀️ Sunny / Clear";
  } else if (weather == "rain") {
    return "🌦️ Light Rain";
  } else if (weather == "storm") {
    return "⛈️ Thunderstorm";
  } else if (weather == "snow") {
    return "❄️ Snowy / Cold";
  } else {
    return "💨 Windy";
  }
}


// ---------- 3. SHOW THE FORECAST ----------
// runs when the page loads, when a city is chosen and when the button is clicked
function showForecast() {
  // find out which city is selected
  var city = document.getElementById("city").value;

  // pick the matching data
  var days;
  if (city == "Delhi") {
    days = delhi;
  } else if (city == "Shimla") {
    days = shimla;
  } else if (city == "Goa") {
    days = goa;
  } else if (city == "Dubai") {
    days = dubai;
  } else if (city == "Manali") {
    days = manali;
  } else {
    days = london;
  }

  // build one table row for each day
  var rows = "";
  for (var i = 0; i < days.length; i++) {
    var day = days[i];
    var swing = day.max - day.min;   // difference between day and night
    var note = swing + "°C";
    var rowClass = "";

    // wide swing if the difference is 12 or more
    if (swing >= 12) {
      rowClass = ' class="wide"';
      note = note + " <mark>wide swing!</mark>";
    }

    rows = rows + "<tr" + rowClass + ">";
    rows = rows + "<td>Day " + (i + 1) + "</td>";
    rows = rows + "<td>" + getIcon(day.weather) + "</td>";
    rows = rows + "<td>" + day.max + "</td>";
    rows = rows + "<td>" + day.min + "</td>";
    rows = rows + "<td>" + day.humidity + "</td>";
    rows = rows + "<td>" + day.rain + "</td>";
    rows = rows + '<td>' + note + '<br><progress value="' + swing + '" max="15"></progress></td>';
    rows = rows + "</tr>";
  }

  // put the rows and the heading on the page
  document.getElementById("rows").innerHTML = rows;
  document.getElementById("caption").innerHTML = "Weather forecast for " + city;

  // now the clothing advice
  showAdvice(days);
}


// ---------- 4. CLOTHING ADVICE ----------
function showAdvice(days) {
  // find the hottest day, the coldest night and what weather is coming
  var hottest = 0;
  var coldest = 100;
  var hasRain = false;
  var hasStorm = false;
  var hasSnow = false;
  var hasWind = false;
  var bigSwing = false;

  for (var i = 0; i < days.length; i++) {
    if (days[i].max > hottest) {
      hottest = days[i].max;
    }
    if (days[i].min < coldest) {
      coldest = days[i].min;
    }
    if (days[i].weather == "rain") {
      hasRain = true;
    }
    if (days[i].weather == "storm") {
      hasStorm = true;
    }
    if (days[i].weather == "snow") {
      hasSnow = true;
    }
    if (days[i].weather == "windy") {
      hasWind = true;
    }
    if (days[i].max - days[i].min >= 12) {
      bigSwing = true;
    }
  }

  // write the advice, one line for each condition
  var advice = "";

  if (coldest <= 5) {
    advice = advice + "<li>Cold nights at " + coldest + "°C - pack a heavy jacket, gloves and a woolen cap.</li>";
  } else if (coldest <= 15) {
    advice = advice + "<li>Chilly evenings at " + coldest + "°C - pack a light woolen sweater and a windbreaker jacket.</li>";
  } else {
    advice = advice + "<li>Nights stay warm (lowest " + coldest + "°C) - light cotton clothes are enough.</li>";
  }

  if (hottest >= 35) {
    advice = advice + "<li>Hot afternoons up to " + hottest + "°C - wear loose cotton clothes, carry a cap and sunscreen.</li>";
  }
  if (hasRain) {
    advice = advice + "<li>Light rain expected - carry an umbrella.</li>";
  }
  if (hasStorm) {
    advice = advice + "<li>Thunderstorm expected - take a raincoat and waterproof shoes.</li>";
  }
  if (hasSnow) {
    advice = advice + "<li>Snow expected - wear waterproof boots and thermal innerwear.</li>";
  }
  if (hasWind) {
    advice = advice + "<li>Windy days - a windbreaker will help.</li>";
  }
  if (bigSwing) {
    advice = advice + "<li>Big difference between day and night - carry layers you can take off.</li>";
  }

  document.getElementById("tips").innerHTML = advice;
}


// show Delhi when the page first opens
showForecast();
