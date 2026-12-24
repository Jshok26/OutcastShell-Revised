const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/index.html', { root: __dirname });
});

app.get('/activities', async (req, res) => {
  console.log('Attempting to get saved activities');

  const { data, error } = await supabase.from('saved_items').select().eq('kind', 'plan');

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    console.log(`Recieved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.post('/activities', async (req, res) => {
  console.log('Attempting to save activity');
  console.log(`Request: ${JSON.stringify(req.body)}`);

const city = req.body.city;
const latitude = req.body.latitude;
const longitude = req.body.longitude;
const timezone = req.body.timezone;
const activity = req.body.activity;
const activityTime = req.body.activity_time;

if (!city || !activity || !activityTime || !timezone) {
  res.statusCode = 400;
  res.json({
    message: 'Please fill out the required fields',
  });
  return;
}

if (typeof latitude !== 'number' || typeof longitude !== 'number' ||
    latitude < -90 || latitude > 90 ||
    longitude < -180 || longitude > 180) {
  res.statusCode = 400;
  res.json({
    message: 'Invalid latitude or longitude',
  });
  return;
}

  const { data, error } = await supabase
    .from('saved_items')
    .insert([
      {
      city: city,
      latitude: latitude,
      longitude: longitude,
      timezone: timezone,
      activity: activity,
      activity_time: activityTime,
      kind: 'plan',
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});
app.get('/geocode', async (req, res) => {
  const city = req.query.city;

  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5`
    );

    const data = await response.json();

    if (!response.ok) {
      res.statusCode = 500;
      res.json({
        message: 'An error occurred when searching for this city',
      });
    } else {
      res.json(data);
    }
  } catch (error) {
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when retrieving this city data',
    });
  }
});

app.get('/weather', async (req, res) => {
const latitude = req.query.latitude;
const longitude = req.query.longitude;

  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph&hourly=temperature_2m&timezone=auto&forecast_days=1`
    );

    const data = await response.json();

    if (!response.ok) {
      res.statusCode = 500;
      res.json({
        message: 'An error occurred when searching for this city',
      });
    } else {
      res.json(data);
    }
  } catch (error) {
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when retrieving this city data',
    });
  }
});
app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});
