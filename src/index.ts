import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// endpoint dasar untuk cek kesehatan server
app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Toko POS API is running successfully!'});
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
