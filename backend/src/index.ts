import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 4000;

app.use(express.json());

app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'ATS Backend is running' });
});

app.listen(port, () => {
  console.log(`⚡ Server is running at http://localhost:${port}`);
});
