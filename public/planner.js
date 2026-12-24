async function createActivity() {

 const city = document.getElementById('city').value;

const locationData = await fetch(`/geocode?city=${encodeURIComponent(city)}`)
  .then((result) => result.json());
console.log(locationData); 
if (!locationData.results || locationData.results.length === 0) {
  alert('City not found'); 
  return;
}
const location = locationData.results[0];

  await fetch(`/activities`, {
    method: 'POST',
    body: JSON.stringify({
    city: location.name,
   latitude: location.latitude,
   longitude: location.longitude,
   timezone: location.timezone,
   activity: document.getElementById('activity').value,
   activity_time: document.getElementById('activityTime').value,
   }),

    headers: {
      'content-type': 'application/json',
    },
  }).then((result) => result.json());

  await loadActivityData();
}

async function loadActivityData() {
  await fetch('/activities')
    .then((result) => result.json())
    .then((resultJson) => {
      console.log(`Result JSON`, resultJson);
      const table = document.createElement('table');
      table.setAttribute('id', 'activityInfoTable');
      const tableRow = document.createElement('tr');

      const tableHeadingCity = document.createElement('th');
      tableHeadingCity.innerHTML = 'City';

      const tableHeadingActivity = document.createElement('th');
      tableHeadingActivity.innerHTML = 'Activity';

      const tableHeadingTime = document.createElement('th');
      tableHeadingTime.innerHTML = 'Date and Time';

      tableRow.appendChild(tableHeadingCity);
      tableRow.appendChild(tableHeadingActivity);
      tableRow.appendChild(tableHeadingTime);

      table.appendChild(tableRow);

      // Add Data to the table
      resultJson.forEach((customer) => {
        const activityTableRow = document.createElement('tr');
        const activityTableCity = document.createElement('td');
        const activityTableActivity = document.createElement('td');
        const activityTableTime = document.createElement('td');

        activityTableCity.innerHTML = customer['city'];
        activityTableActivity.innerHTML = customer['activity'];
        activityTableTime.innerHTML = customer['activity_time'];

        activityTableRow.appendChild(activityTableCity);
        activityTableRow.appendChild(activityTableActivity);
        activityTableRow.appendChild(activityTableTime);

        table.appendChild(activityTableRow);
      });

      const preExistingTable = document.getElementById('activityInfoTable');
      if (preExistingTable) {
        preExistingTable.remove();
      }

      document.body.appendChild(table);
    });
}
async function loadWeather() {
  const city = document.getElementById('city').value;

  const locationData = await fetch(`/geocode?city=${encodeURIComponent(city)}`)
    .then((result) => result.json());

  if (!locationData.results || locationData.results.length === 0) {
    alert('City not found');
    return;
  }

  const location = locationData.results[0];
  const weatherData = await fetch(`/weather?latitude=${location.latitude}&longitude=${location.longitude}`, { cache: 'no-store' })
  .then((result) => result.json());

console.log(weatherData);
const weather = weatherData.current;

document.getElementById('weatherInfo').innerHTML = `
  <p>Temperature: ${weather.temperature_2m} °F</p>
  <p>Humidity: ${weather.relative_humidity_2m}%</p>
  <p>Precipitation: ${weather.precipitation} mm</p>
  <p>Wind Speed: ${weather.wind_speed_10m} mph</p>
`;
const oldChart = Chart.getChart('weatherChart');

if (oldChart) {
  oldChart.destroy();
}
const ctx = document.getElementById('weatherChart');

new Chart(ctx, {
  type: 'line',
  data: {
    labels: weatherData.hourly.time,
    datasets: [{
      label: 'Temperature (°F)',
      data: weatherData.hourly.temperature_2m
    }]
  }
});
}

flatpickr('#activityTime', {
  enableTime: true,
  dateFormat: 'Y-m-d H:i'
});


window.onload = loadActivityData;