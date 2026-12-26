import { Request, Response } from 'express';
import { query } from '../../config/db';

// GET /api/products
export const getProducts = async (req: Request, res: Response) => 
{
  try {
    const result = await query('SELECT * FROM products ORDER BY id ASC');
    res.json({ success: true, data: result.rows });
  }

  catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};


//GET by id
export const getProductById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ success: false, message: 'id must be a positive integer' });
    }

    const result = await query('SELECT * FROM products WHERE id = $1', [id]);
    if (result.rows.length === 0){
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: result.rows[0] });
  }

  catch(error){
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};


// POST /api/products
export const createProduct = async (req: Request, res: Response) =>
{
  try {
    const { name, price, stock } = req.body;

    // Guard validasi name
    if (typeof name !== 'string' || name.trim() === '') {
      return res.status(400).json({ success: false, message: 'name is required' });
    }

    // Guard validasi: price
    const priceNum = Number(price);
    if (!Number.isFinite(priceNum) || priceNum < 0){
      return res.status(400).json({
        success: false,
        message: 'price must be a number >= 0',
      });
    }

    // Guard validasi: stock
    const stockNum = Number(stock);
    if (!Number.isFinite(stockNum) || !Number.isInteger(stockNum) || stockNum < 0) {
      return res.status(400).json({
        success: false,
        message: 'stock must be an integer >= 0',
      });
    }

    const queryText = 'INSERT INTO products (name, price, stock) VALUES ($1, $2, $3) RETURNING *';
    const values = [name.trim(), priceNum, stockNum];

    const result = await query(queryText, values);
    res.status(201).json({
      success: true,
      message: 'Product created in database',
      data: result.rows[0]
    });
  }

  catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};


//DELETE by id
export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ success: false, message: 'id must be a positive integer' });
    }
    const result = await query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0){
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json ({ success: true, message: 'Product deleted', data: result.rows[0] });
  }

  catch(error){
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

