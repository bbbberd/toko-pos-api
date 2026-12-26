import { Request, Response } from 'express';
import { query } from '../../config/db';

// GET /api/products
export const getProducts = async (req: Request, res: Response) => 
{
  try 
  {
    const result = await query('SELECT * FROM products ORDER BY id ASC');
    res.json({ success: true, data: result.rows });
  }

  catch (error)
  {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

// POST /api/products
export const createProduct = async (req: Request, res: Response) =>
{
  try {
    const { name, price, stock } = req.body;
    const queryText = 'INSERT INTO products (name, price, stock) VALUES ($1, $2, $3) RETURNING *';
    const values = [name, Number(price), Number(stock)];

    const result = await query(queryText, values);
    res.status(201).json({
      success: true,
      message: 'Product created in database',
      data: result.rows[0]
    });
  }
  catch (error)
  {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};
