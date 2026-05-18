// Load WMATA train data from backend
async function loadTrainData() {
  const trainResults = document.getElementById('trainResults');

  if (!trainResults) return;

  trainResults.innerHTML = '<p>Loading train data...</p>';

  try {
    const response = await fetch('/api/trains');
    const data = await response.json();

    const trains = data.TrainPositions || [];

    trainResults.innerHTML = '';

    trains.slice(0, 8).forEach((train) => {
      const trainCard = document.createElement('div');
      trainCard.classList.add('train-item');

      trainCard.innerHTML = `
        <strong>🚆 Train ID:</strong> ${train.TrainId || 'Unknown'}<br>
        <strong>➡️ Direction:</strong> ${train.DirectionNum || 'Unknown'}<br>
        <strong>📍 Circuit ID:</strong> ${train.CircuitId || 'Unknown'}<br>
        <strong>Service Type:</strong> ${train.ServiceType || 'Unknown'}
      `;

      trainResults.appendChild(trainCard);
    });

    createTrainChart(trains);
  } catch (error) {
    trainResults.innerHTML = '<p>Could not load train data.</p>';
    console.error(error);
  }
}

// Create chart using Chart.js
function createTrainChart(trains) {
  const chartCanvas = document.getElementById('trainChart');

  if (!chartCanvas) return;

  const directionOne = trains.filter((train) => train.DirectionNum === 1).length;
  const directionTwo = trains.filter((train) => train.DirectionNum === 2).length;

  new Chart(chartCanvas, {
    type: 'bar',
    data: {
      labels: ['Direction 1', 'Direction 2'],
      datasets: [
        {
          label: 'Number of Trains',
          data: [directionOne, directionTwo]
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: true
        }
      }
    }
  });
}

// Load saved stations from Supabase through backend
async function loadFavorites() {
  const favoritesList = document.getElementById('favoritesList');

  if (!favoritesList) return;

  favoritesList.innerHTML = '<p>Loading saved stations...</p>';

  try {
    const response = await fetch('/api/favorites');
    const favorites = await response.json();

    favoritesList.innerHTML = '';

    favorites.forEach((station) => {
      const stationCard = document.createElement('div');
      stationCard.classList.add('favorite-item');

      stationCard.innerHTML = `
        <strong>📍 Station:</strong> ${station.station_name}<br>
        <strong>Station Code:</strong> ${station.station_code || 'N/A'}<br>
        <strong>Line Code:</strong> ${station.line_code || 'N/A'}
      `;

      favoritesList.appendChild(stationCard);
    });
  } catch (error) {
    favoritesList.innerHTML = '<p>Could not load favorite stations.</p>';
    console.error(error);
  }
}

// Save a new favorite station to Supabase through backend
async function saveFavoriteStation(event) {
  event.preventDefault();

  const stationName = document.getElementById('stationName').value;
  const stationCode = document.getElementById('stationCode').value;
  const lineCode = document.getElementById('lineCode').value;
  const saveMessage = document.getElementById('saveMessage');

  const newStation = {
    station_name: stationName,
    station_code: stationCode,
    line_code: lineCode
  };

  try {
    const response = await fetch('/api/favorites', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newStation)
    });

    const data = await response.json();

    if (response.ok) {
      saveMessage.textContent = 'Station saved successfully!';

      Swal.fire({
        title: 'Station Saved',
        text: 'Your favorite station was saved successfully.',
        icon: 'success',
        confirmButtonText: 'OK'
      });

      document.getElementById('favoriteForm').reset();
      loadFavorites();
    } else {
      saveMessage.textContent = 'Could not save station.';

      Swal.fire({
        title: 'Error',
        text: data.error || 'Could not save the station.',
        icon: 'error',
        confirmButtonText: 'OK'
      });
    }
  } catch (error) {
    console.error('Error saving favorite station:', error);
    saveMessage.textContent = 'Could not save station.';

    Swal.fire({
      title: 'Error',
      text: 'Something went wrong while saving the station.',
      icon: 'error',
      confirmButtonText: 'OK'
    });
  }
}
// Event listeners

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  const loadTrainsBtn = document.getElementById('loadTrainsBtn');
  const loadFavoritesBtn = document.getElementById('loadFavoritesBtn');
  const favoriteForm = document.getElementById('favoriteForm');
  const selectedStation = document.getElementById('selectedStation');
  const stationLabel = document.getElementById('stationLabel');

  const trainIcon = document.querySelector('.train-icon');

  let trainPosition = 10;

  function moveTrainIcon() {
    if (trainIcon) {
      trainPosition += 5;

      if (trainPosition > 90) {
        trainPosition = 10;
      }

      trainIcon.style.left = trainPosition + '%';
      console.log('Train moved to:', trainPosition);
    }
  }

  setInterval(moveTrainIcon, 2000);

  if (selectedStation && stationLabel) {
    selectedStation.addEventListener('change', () => {
      stationLabel.textContent = selectedStation.value;
    });
  }

  if (loadTrainsBtn) {
    loadTrainsBtn.addEventListener('click', loadTrainData);
  }

  if (loadFavoritesBtn) {
    loadFavoritesBtn.addEventListener('click', loadFavorites);
  }

  if (favoriteForm) {
    favoriteForm.addEventListener('submit', saveFavoriteStation);
  }
});