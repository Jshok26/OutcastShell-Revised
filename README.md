# OutcastShell

OutcastShell is a web application designed to help users plan outdoor activities based on weather conditions. Users can search for a city, check the current weather, view hourly temperatures, and save activities they want to do. The goal is to make planning outdoor activities easier without having to switch between multiple apps.

## Team Members

- Rushan Heaven
- Jana Shokry
  
## Application URL
https://outcastshell.vercel.app/
## Features

- Search for a city
- View current temperature, humidity, precipitation, and wind speed
- View hourly temperature forecasts
- Select a date and time for an activity
- Save and view planned activities

## Application Pages

- Home: Introduces OutcastShell and its features.
- About: Explains the purpose of the application and the technologies used.
- Activity Planner: Allows users to check weather conditions and save activities.

## Target Browsers

OutcastShell is intended for modern browsers such as Google Chrome, Microsoft Edge, Firefox, and Safari. JavaScript and an internet connection are required for the application to work properly.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express
- Supabase
- Open-Meteo API
- Chart.js
- Flatpickr

## Developer Manual
## Installation

Before running the application, developers will need:

- Node.js
- npm
- Visual Studio Code
- A Supabase account
- Git

### How to install

1. Clone the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Open the terminal.
4. Install the required dependencies:

       npm install

5. Create a .env file in the main project folder.
6. Add the Supabase credentials:

       SUPABASE_URL=your_supabase_url
       SUPABASE_KEY=your_supabase_key

The .env file should not be uploaded to GitHub because it contains database credentials.

## Running the Application

To start the application, run:

    node index.js

Once the server is running, open:

    http://localhost:3000

Developers can also use Nodemon to automatically restart the server when changes are made.

    npm install --save-dev nodemon
    npx nodemon index.js

## API Endpoints

### GET /geocode

Retrieves location information using the Open-Meteo Geocoding API.

Example:

    /geocode?city=Columbia

The response includes the city name, latitude, longitude, and timezone.

### GET /weather

Retrieves current weather conditions and hourly temperature forecasts using latitude and longitude.

Example:

    /weather?latitude=38.98&longitude=-76.93

The weather information includes:

- Temperature
- Humidity
- Precipitation
- Wind speed
- Hourly temperatures

Temperature is displayed in Fahrenheit and wind speed is displayed in miles per hour.

### GET /activities

Retrieves saved activities from the Supabase database.

The frontend uses the returned information to create the saved activities table.

### POST /activities

Saves a new activity to the Supabase database.

The request includes:

- city
- latitude
- longitude
- timezone
- activity
- activity_time

The backend checks the required information before inserting the activity into the database.

## External APIs

### Open-Meteo

Open-Meteo is used to retrieve location and weather information. The geocoding API converts the city entered by the user into geographic coordinates. These coordinates are then used to retrieve weather data.

Documentation: https://open-meteo.com/en/docs

## JavaScript Libraries

### Chart.js

Chart.js is used to display hourly temperatures in a line graph. The hourly time values are used as the labels, and the hourly temperatures are used as the data.

When a user searches for another city, the previous chart is removed before a new chart is created.

Documentation: https://www.chartjs.org/docs/

### Flatpickr

Flatpickr is used to allow users to select a date and time when creating an activity.

Documentation: https://flatpickr.js.org/

Both libraries are imported through CDN links in planner.html.

## Testing

The application was manually tested by:

- Navigating between the three pages.
- Searching for different cities.
- Checking current weather conditions.
- Displaying hourly temperature graphs.
- Selecting dates and times.
- Saving activities.
- Retrieving activities from Supabase.

## Known Issues and Troubleshooting

### Node.js Server Conflicts

One of the main issues encountered during development was older Node.js server processes continuing to run on port 3000. This caused the application to return outdated information even after changes were made to the backend.

This issue also affected Chart.js because the hourly weather data was not being returned properly.

The issue was resolved by identifying the process running on port 3000 using the following Windows terminal command:

    netstat -ano | findstr :3000

The older process was then terminated using:

    taskkill /PID <process_id> /F

Nodemon was also installed to automatically restart the server whenever backend changes were made.

### Weather Graph Not Displaying

During development, the graph did not display because the hourly weather data was undefined.

Developers can use the browser console to inspect the API response and check whether hourly weather data is being returned.

### Activities Not Saving

An issue occurred when the HTML form was closed before the input fields. This prevented the Save Activity button from submitting the form correctly.

The issue was resolved by placing the input fields and submit button inside the form.

## Current Limitations

- The hourly forecast only displays temperatures for the current day.
- The application does not support individual user accounts.
- Saved activities are shared between users.
- Activities cannot currently be edited or deleted.
- Weather information is not automatically matched to the scheduled activity time.

## Future Development

Future developers could improve OutcastShell by adding:

- User authentication and individual profiles.
- The ability to edit and delete activities.
- weekly/monthly weather forecasts.
- Weather forecasts based on scheduled activity dates and times.
- Favorite locations.
- Improve styling.



## Installation

1. Install Node.js and npm.
2. Clone the GitHub repository.
3. Open the project folder in VS Code.
4. Run the following command to install the dependencies:

   npm install

5. Set up a Supabase project with the saved_items table.
6. Create a .env file in the main project folder.
7. Add the following environment variables:

   SUPABASE_URL=your_supabase_url
   SUPABASE_KEY=your_supabase_key

8. Start the application:

   node index.js

9. Open http://localhost:3000 in your browser.

## Running with Nodemon

Nodemon can be used to automatically restart the server whenever changes are made to the backend.

Install Nodemon:

    npm install --save-dev nodemon

Start the server:

    npx nodemon index.js

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /geocode | Retrieves location information based on the city entered by the user. |
| GET | /weather | Retrieves current weather conditions and hourly temperatures from Open-Meteo. |
| GET | /activities | Retrieves saved activities from Supabase. |
| POST | /activities | Saves a new activity to Supabase. |

## JavaScript Libraries

### Chart.js

Chart.js is used to display hourly temperatures in a line graph. The temperature data is retrieved from the Open-Meteo API.

### Flatpickr

Flatpickr is used to allow users to select a date and time when planning an activity.

## Testing

The application was tested by checking the following functions:

- Navigation between all three pages
- Searching for cities
- Retrieving current weather conditions
- Displaying hourly temperature forecasts
- Selecting dates and times
- Saving and retrieving activities

## Known Issues

One of the main issues encountered during development was older Node.js server processes continuing to run on port 3000. This caused the application to retrieve outdated data even after changes were made to the backend.

This issue was resolved by identifying and terminating the older server process through the terminal. Nodemon was also installed to automatically restart the server when backend changes were made.

## Current Limitations

- Hourly weather forecasts are limited to the current day.
- The application does not have user authentication.
- Saved activities are shared between users.
- Users cannot currently edit or delete saved activities.
- The weather forecast is not automatically matched to the scheduled activity time.

## Future Development

In the future, we would like to implement user accounts, allow users to edit and delete activities, extend the weather forecast, and provide weather information based on the date and time of a planned activity.

## External Resources

- [Open-Meteo](https://open-meteo.com/)
- [Supabase](https://supabase.com/)
- [Chart.js](https://www.chartjs.org/)
- [Flatpickr](https://flatpickr.js.org/)
- [Express](https://expressjs.com/)
