import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';

import { connectToDatabase } from './config/database.js';

dotenv.config();

const app = express();
const port = Number(process.env.PORT ?? 8000);

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'octofit-backend' });
});

async function startServer(): Promise<void> {
  await connectToDatabase();

  app.listen(port, () => {
    console.log(`OctoFit Tracker API listening on http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start the OctoFit Tracker API:', error);
  process.exit(1);
});
