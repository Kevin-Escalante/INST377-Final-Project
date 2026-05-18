# Developer Manual

## Project Overview

DMV Metro Tracker is a Node.js web application that displays Metro-related station and train information for users in the DMV area. The application uses an Express backend, Supabase for saved station data, and the WMATA Train Positions API for live train position data.

The main functionality page is `tracker.html`. On this page, users can load live WMATA train data, view a train direction chart, save favorite stations, and load saved stations from the Supabase database.

The project also uses two front-end JavaScript libraries:

- Chart.js for the train direction chart
- SweetAlert2 for popup messages when saving a station

## How to Install the Application

1. Clone the GitHub repository:

```bash
git clone https://github.com/Kevin-Escalante/INST377-Final-Project.git
```

2. Move into the project folder:

```bash
cd INST377-Final-Project
```

3. Install the project dependencies:

```bash
npm install
```

4. Create a `.env` file in the main project folder.

5. Add the following environment variables to the `.env` file:

```env
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
WMATA_API_KEY=your_wmata_api_key
```

The `.env` file should not be pushed to GitHub. It should stay ignored by `.gitignore`.

## How to Run the Application on a Server

To run the project locally, use:

```bash
npm start
```

The application should run on:

```text
http://localhost:3000
```

Main pages:

```text
http://localhost:3000/index.html
http://localhost:3000/about.html
http://localhost:3000/tracker.html
```

The backend server is located in `index.js`.

## How to Run Tests

There are currently no automated tests writen for this project.

To manually test the project:

1. Run the server with `npm start`.
2. Open `http://localhost:3000/tracker.html`.
3. Click **Load Train Data** and confirm that WMATA train data appears.
4. Confirm that the train direction chart appears after loading train data.
5. Enter a station name, station code, and line code in the Save a Favorite Station form.
6. Click **Save Station** and confirm that the SweetAlert2 success popup appears.
7. Click **Load Saved Stations** and confirm that the saved station appears on the page.
8. Test the navigation links for Home, About, and Tracker.

## API Endpoints

### GET `/api/favorites`

This endpoint retrieves saved favorite stations from the Supabase database.

Example response:

```json
[
  {
    "id": 1,
    "station_name": "College Park-U of MD",
    "station_code": "E09",
    "line_code": "GR"
  }
]
```

### POST `/api/favorites`

This endpoint writes a new favorite station to the Supabase database.

Example request body:

```json
{
  "station_name": "L'Enfant Plaza",
  "station_code": "F03",
  "line_code": "GR"
}
```

### GET `/api/trains`

This endpoint gets live train position data from the WMATA Train Positions API through the backend.

The front end uses this endpoint when the user clicks **Load Train Data**. The data is displayed in the Live Train Data section and is also used to create the train direction chart.

Example response structure:

```json
{
  "TrainPositions": [
    {
      "TrainId": "123",
      "DirectionNum": 1,
      "CircuitId": 456,
      "ServiceType": "Normal"
    }
  ]
}
```

## Known Bugs and Limitations

The train icon on the station screen tracker is currently a visual simulation. The original goal was to make the icon follow the actual live position of a WMATA train between stations. However, the WMATA Train Positions API returns train position information using fields such as `CircuitId`, and the current project does not include a translation map that connects each `CircuitId` to an exact visual position between the previous station, current station, and next station.

Because of that, the train icon moves across the line as a visual demonstration, but it does not currently stop at the station or follow the exact live position of a real train.
The live WMATA data is still being loaded and displayed through the backend. The chart also uses the live train data to compare how many trainss are traveling in each direction.

Other known limitations:

- The train direction chart only appears after the user clicks **Load Train Data**.
- The station dropdown updates the current station label, but the previous station and next station labels are not dynamically changed yet.
- The tracker does not currently filter live trains by selected station.
- The project does not currently include automated tests.
-

## Roadmap for Future Development

Future improvements could include mapping WMATA `CircuitId` values to exact station or track segments. This would allow the train icon to move based on actual live train position data instead of a simulated animation.
Another improvement would be adding WMATA train prediction data so users can see estimated arrival times for selected stations.

The app could also be improved by adding:

- A map view of Metro stations
- More station options in the dropdown
- Line filtering by Metro line color
- Better mobile styling
- Automated tests for backend API endpoints
- More detailed error messages for users
- A mor accurate station screen that changes based on the selected station
