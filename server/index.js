const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_PATH = path.join(__dirname, 'data', 'travels.json');

function readData(){
  const raw = fs.readFileSync(DATA_PATH, 'utf8');
  return JSON.parse(raw);
}

app.get('/api/travels', (req, res) => {
  const data = readData();
  res.json(data);
});

app.get('/api/travels/:id', (req, res) => {
  const data = readData();
  const item = data.find(t => String(t.id) === String(req.params.id));
  if(!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
