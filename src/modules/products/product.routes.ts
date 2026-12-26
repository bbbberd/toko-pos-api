import { Router } from 'express';
import { getProducts, getProductById, createProduct, deleteProduct } from './product.controller';

const router = Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', createProduct);
router.delete('/:id', deleteProduct)

export default router;
