import { Request, Response } from 'express';

// Data dummy untuk simulasi produk
let products = [
  { id: 1, name: 'Ultramilk', price: 6000, stock: 123 },
  { id: 2, name: 'Le Minerale, 1.5 liter', price: 6000, stock: 10 }
];

// GET /api/products - Mengambil semua produk
export const getProducts = (req: Request, res: Response) => {
  res.json({ success: true, data: products });
};

// POST /api/products - Menambah produk baru
export const createProduct = (req: Request, res: Response) => {
  const { name, price, stock } = req.body;
  const newProduct = {
    id: products.length + 1,
    name,
    price: Number(price),
    stock: Number(stock)
  };
  products.push(newProduct);
  res.status(201).json({ success: true, message: 'Product created', data: newProduct });
};
