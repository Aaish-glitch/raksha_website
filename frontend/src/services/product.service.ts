import { apiService } from './api.service';
import { IProduct, IPaginatedResponse, IApiResponse } from 'types/index';

export class ProductService {
  async getProducts(page: number = 1, limit: number = 20, search?: string) {
    const response = await apiService.get<IApiResponse<IPaginatedResponse<IProduct>>>(
      '/products',
      {
        params: { page, limit, search },
      },
    );
    return response.data;
  }

  async getProductById(id: string) {
    const response = await apiService.get<IApiResponse<IProduct>>(`/products/${id}`);
    return response.data;
  }

  async createProduct(product: Partial<IProduct>) {
    const response = await apiService.post<IApiResponse<IProduct>>('/products', product);
    return response.data;
  }

  async updateProduct(id: string, updates: Partial<IProduct>) {
    const response = await apiService.put<IApiResponse<IProduct>>(
      `/products/${id}`,
      updates,
    );
    return response.data;
  }

  async deleteProduct(id: string) {
    const response = await apiService.delete<IApiResponse<null>>(`/products/${id}`);
    return response.data;
  }
}

export const productService = new ProductService();
