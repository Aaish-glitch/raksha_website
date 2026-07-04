import { create } from 'zustand';
import { IProduct } from 'types/index';
import { productService } from '@services/product.service';

interface ProductStore {
  products: IProduct[];
  currentProduct: IProduct | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  isLoading: boolean;
  error: string | null;
  getProducts: (page?: number, limit?: number, search?: string) => Promise<void>;
  getProductById: (id: string) => Promise<void>;
  setCurrentProduct: (product: IProduct | null) => void;
}

export const useProductStore = create<ProductStore>((set) => ({
  products: [],
  currentProduct: null,
  pagination: { page: 1, limit: 20, total: 0, totalPages: 0 },
  isLoading: false,
  error: null,

  getProducts: async (page = 1, limit = 20, search) => {
    set({ isLoading: true, error: null });
    try {
      const response = await productService.getProducts(page, limit, search);
      if (response.success && response.data) {
        set({
          products: response.data.data,
          pagination: {
            page: response.data.page,
            limit: response.data.limit,
            total: response.data.total,
            totalPages: response.data.totalPages,
          },
        });
      }
    } catch (error: any) {
      set({ error: error.response?.data?.message || 'Failed to fetch products' });
    } finally {
      set({ isLoading: false });
    }
  },

  getProductById: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await productService.getProductById(id);
      if (response.success) {
        set({ currentProduct: response.data! });
      }
    } catch (error: any) {
      set({ error: error.response?.data?.message || 'Failed to fetch product' });
    } finally {
      set({ isLoading: false });
    }
  },

  setCurrentProduct: (product) => {
    set({ currentProduct: product });
  },
}));
