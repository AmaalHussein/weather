// decleration
var dataList = [];
var searchInput = document.querySelector("#search");
var lastSearch = "Alexandria";

// addEventListener
searchInput.addEventListener("input", function (e) {
  var term = e.target.value.trim();
  if (term === "") {
    getData(lastSearch);
  } else {
    searchData(term);
  }
});

// get data
async function getData(city = "Alexandria") {
  var data = await fetch(  `https://api.weatherapi.com/v1/forecast.json?key=cb438cee3cfd41d4948174710252710&q=${city}&days=3`);
  var result = await data.json();
  console.log(result);
  if (!result || !result.forecast) {
    display(dataList);
    return;
  }
  dataList = result.forecast.forecastday.map((day) => ({...day, location: result.location, }));
  lastSearch = city;
  display(dataList, result.current);
}
getData();

// display data
function display(list, current) {
  if (!list || list.length === 0) return;
  var getDateInfo = (dateStr) => {
    var parts = dateStr.split("-");
    var d = new Date(+parts[0], +parts[1] - 1, +parts[2]);
    return {
      day: d.toLocaleDateString("en-US", { weekday: "long" }),
      date: d.toLocaleDateString("en-US", { day: "numeric", month: "long" }),
    };
  };

  var day1 = getDateInfo(list[0].date);
  var day2 = getDateInfo(list[1].date);
  var day3 = getDateInfo(list[2].date);

  var cartona = `
    <!-- today -->
    <div class="col-lg-4">
      <div class="card h-100">
        <div class="card-header d-flex justify-content-between">
          <div class="day color">${day1.day}</div>
          <div class="date color">${day1.date}</div>
        </div>
        <div class="card-body">
          <div class="location font color">${list[0].location.name}</div>
          <div class="degree d-flex align-items-center">
            <div class="num text-white">${current.temp_c}<sup>o</sup>C</div>
            <img src="https:${current.condition.icon}" alt="the weather" class="mt-5">
          </div>
          <div class="clear blues">${current.condition.text}</div>
          <span class="color me-3"><img src="../img/icon-umberella.png" alt="umberella icon"> ${list[0].day.daily_chance_of_rain || 0}%</span>
          <span class="color me-3"><img src="../img/icon-wind.png" alt="wind icon"> ${current.wind_kph}km/h</span>
          <span class="color"><img src="../img/icon-compass.png" alt="compass icon"> ${current.wind_dir}</span>
        </div>
      </div>
    </div>

    <!-- tomorrow -->
    <div class="col-lg-4">
      <div class="card h-100 card2 color_card">
        <div class="card-header text-center color">${day2.day}</div>
        <div class="card-body text-center">
          <img src="https:${list[1].day.condition.icon}" alt="the weather" class="mt-3 w-90">
          <div class="degree text-white">${list[1].day.avgtemp_c}<sup>o</sup>C</div>
          <small class="color">${list[1].day.mintemp_c}<sup>o</sup></small>
          <div class="custom blues">${list[1].day.condition.text}</div>
        </div>
      </div>
    </div>

    <!-- after tomorrow-->
    <div class="col-lg-4">
      <div class="card h-100 card2">
        <div class="card-header text-center color">${day3.day}</div>
        <div class="card-body text-center">
          <img src="https:${list[2].day.condition.icon}" alt="the weather" class="mt-3 w-90">
          <div class="degree text-white">${list[2].day.avgtemp_c}<sup>o</sup>C</div>
          <small class="color">${list[2].day.mintemp_c}<sup>o</sup></small>
          <div class="custom blues">${list[2].day.condition.text}</div>
        </div>
      </div>
    </div>
  `;

  document.querySelector("#weatherData").innerHTML = cartona;
}

// search function
function searchData(term) {
  getData(term);
}
