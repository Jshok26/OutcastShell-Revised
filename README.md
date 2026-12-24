# OutcastShell

OutcastShell is a web application designed to help users plan outdoor activities based on weather conditions. Users can search for a city, check the current weather, view hourly temperatures, and save activities they want to do. The goal is to make planning outdoor activities easier without having to switch between multiple apps.

## Team Members

- Rushan Heaven
- Jana Shokry
  
## Application URL
[OutcastShell](outcastshellrevised.vercel.app)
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


# Developer Documentation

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
