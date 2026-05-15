
const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const cors = require('cors');
const routes = require('./routes/index.js');


const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Main routes
app.use('/', routes);

app.listen(port, () => {
  console.log(`Backend server is running on port ${port}`);
});
