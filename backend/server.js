const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, 'data.json');

console.log("Will be saving data to:", DATA_FILE);

// --- Middleware ---
app.use(cors());
app.use(express.json());

// --- Helper Functions ---

// Reads data from the JSON file
const readData = () => {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    // If file doesn't exist or is empty, return an empty array
    return [];
  }
};

// Writes data to the JSON file
const writeData = (data) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error("Error writing to file:", err);
  }
};

// --- Routes ---

/**
 * GET /api/caffeine
 */
app.get('/api/caffeine', (req, res) => {
  let caffeineData = readData();

  if (req.query.category) {
    caffeineData = caffeineData.filter(item => item.category === req.query.category);
  }

  const sorted = caffeineData.sort((a, b) => b.caffeine - a.caffeine);
  res.json(sorted);
});

/**
 * POST /api/caffeine
 */
app.post('/api/caffeine', (req, res) => {
  const { name, caffeine, category } = req.body;

  if (!name || caffeine === undefined || !category) {
    return res.status(400).json({ error: "Missing required fields." });
  }

  // 1. Read existing data
  const caffeineData = readData();

  // 2. Add new item
  const newItem = {
    id: Date.now(),
    name,
    caffeine: Number(caffeine),
    category
  };
  caffeineData.push(newItem);

  // 3. Save back to file
  writeData(caffeineData);

  console.log(`Saved to disk: ${name}`);
  res.status(201).json(newItem);
});

app.listen(PORT, () => {
  console.log(`✅ Persistent Backend running at http://localhost:${PORT}`);
});