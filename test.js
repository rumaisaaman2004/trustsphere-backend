const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Server is working on port 8080!');
});

app.listen(8080, () => {
  console.log('Server running on http://localhost:8080');
});
