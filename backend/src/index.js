import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import routes from './routes/index.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Main routes
app.use('/', routes);

app.listen(port, () => {
  console.log(`Backend server is running on port ${port}`);
});
