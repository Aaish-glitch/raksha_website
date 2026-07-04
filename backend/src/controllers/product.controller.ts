import { Request, Response } from 'express';
import { ProductService } from '@services/product.service.js';
import { sendSuccess, sendError } from '@utils/response.js';
import { asyncHandler } from '@middleware/error.js';
import { CommonUtils } from '@utils/common.js';

const productService = new ProductService();

export const getProducts = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { page = '1', limit = '20', search, sortBy, order } = req.query;

    const products = await productService.getProducts({
      page: parseInt(page as string) || 1,
      limit: Math.min(parseInt(limit as string) || 20, 100),
      search: search as string,
      sortBy: sortBy as string,
      order: (order as 'ASC' | 'DESC') || 'DESC',
    });

    sendSuccess(res, 200, 'Products retrieved successfully', products);
  },
);

export const getProductById = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const product = await productService.getProductById(id);

    if (!product) {
      sendError(res, 404, 'Product not found');
      return;
    }

    sendSuccess(res, 200, 'Product retrieved successfully', product);
  },
);

export const createProduct = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const canManageProducts = req.user?.role === 'admin' || process.env.NODE_ENV === 'development';

    if (!canManageProducts) {
      sendError(res, 403, 'Admin access required');
      return;
    }

    const { name, description, category, price, images, sizes, colors, inventory } =
      req.body;

    if (!name || !category || !price) {
      sendError(res, 400, 'Missing required fields');
      return;
    }

    const product = await productService.createProduct({
      name,
      description,
      category,
      price,
      images,
      sizes,
      colors,
      inventory,
    });

    sendSuccess(res, 201, 'Product created successfully', product);
  },
);

export const updateProduct = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const canManageProducts = req.user?.role === 'admin' || process.env.NODE_ENV === 'development';

    if (!canManageProducts) {
      sendError(res, 403, 'Admin access required');
      return;
    }

    const { id } = req.params;
    const updates = req.body;

    const product = await productService.updateProduct(id, updates);

    if (!product) {
      sendError(res, 404, 'Product not found');
      return;
    }

    sendSuccess(res, 200, 'Product updated successfully', product);
  },
);

export const deleteProduct = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const canManageProducts = req.user?.role === 'admin' || process.env.NODE_ENV === 'development';

    if (!canManageProducts) {
      sendError(res, 403, 'Admin access required');
      return;
    }

    const { id } = req.params;
    const success = await productService.deleteProduct(id);

    if (!success) {
      sendError(res, 404, 'Product not found');
      return;
    }

    sendSuccess(res, 200, 'Product deleted successfully');
  },
);
