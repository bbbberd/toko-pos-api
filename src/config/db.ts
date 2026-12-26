import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

// Membuat pool koneksi menggunakan info dari .env
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const query = (text: string, params?: any[]) => pool.query(text, params);
