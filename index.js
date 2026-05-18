const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config()
app.use(bodyParser.json());
app.use(express.static(__dirname));

// Supabase connection
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

// WMATA API key
const wmataKey = process.env.WMATA_API_KEY;

// Test route
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// GET favorite stations from Supabase
app.get('/api/favorites', async (req, res) => {
  console.log('Getting favorite stations from Supabase');

  const { data, error } = await supabase
    .from('Station_') // make sure this matches your exact Supabase table name
    .select('*');

  if (error) {
    console.log('Error getting favorites:', error);
    res.status(500).json(error);
  } else {
    res.json(data);
  }
});

// POST a new favorite station to Supabase
app.post('/api/favorites', async (req, res) => {
  console.log('Adding favorite station');
  console.log('Request body:', req.body);

  const stationName = req.body.station_name;
  const stationCode = req.body.station_code;
  const lineCode = req.body.line_code;

  if (!stationName) {
    return res.status(400).json({
      message: 'station_name is required'
    });
  }

  const { data, error } = await supabase
    .from('Station_') // make sure this matches your exact Supabase table name
    .insert({
      station_name: stationName,
      station_code: stationCode,
      line_code: lineCode
    })
    .select();

  if (error) {
    console.log('Error adding favorite station:', error);
    res.status(500).json(error);
  } else {
    res.json(data);
  }
});

// GET train positions from WMATA
app.get('/api/trains', async (req, res) => {
  console.log('Getting train positions from WMATA');

  try {
    const response = await fetch(
      'https://api.wmata.com/TrainPositions/TrainPositions?contentType=json',
      {
        headers: {
          api_key: wmataKey
        }
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.log('Error getting WMATA data:', error);
    res.status(500).json({
      message: 'Error getting WMATA train data',
      error: error.message
    });
  }
});

app.listen(port, () => {
  console.log(`DMV Metro Tracker backend is available on port: ${port}`);
});