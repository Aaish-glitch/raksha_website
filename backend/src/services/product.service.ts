import { IProduct, IPaginationQuery, IPaginatedResponse } from '@interfaces/index.js';
import { CommonUtils } from '@utils/common.js';
import { CacheService, cacheKeys } from '@config/redis.js';

export class ProductService extends DatabaseService {
  constructor() {
    super();
  }

  async getProducts(
    query: IPaginationQuery,
  ): Promise<IPaginatedResponse<IProduct>> {
    const { page, limit, search, sortBy = 'createdAt', order = 'DESC' } = query;
    const skip = (page - 1) * limit;

    // Try cache first
    const cacheKey = cacheKeys.PRODUCTS_LIST(page, limit);
    let products = await this.cache.get<IPaginatedResponse<IProduct>>(cacheKey);

    if (!products) {
      // Read product ids from Redis index and page through them
      const total = await this.cache.llen(cacheKeys.ALL_PRODUCTS);
      if (total === 0) {
        return { data: [], total: 0, page, limit, totalPages: 0 };
      }

      const start = skip;
      const end = skip + limit - 1;
      const ids = await this.cache.lrange<string>(cacheKeys.ALL_PRODUCTS, start, end);

      const items: IProduct[] = [];
      for (const id of ids) {
        const p = await this.cache.get<IProduct>(cacheKeys.PRODUCT(id));
        if (p) items.push(p);
      }

      const totalPages = Math.ceil(total / limit);
      products = { data: items, total, page, limit, totalPages };

      // Cache the paginated list for a short time
      await this.cache.set(cacheKey, products, 300);
    }

    return products || { data: [], total: 0, page, limit, totalPages: 0 };
  }

  async getProductById(id: string): Promise<IProduct | null> {
    // Try cache first
    let product = await this.cache.get<IProduct>(cacheKeys.PRODUCT(id));

    if (!product) {
      // Get from database
      // product = await this.executeQuery('SELECT * FROM products WHERE id = ?', [id])
      // if (product) {
      //   await this.cache.set(cacheKeys.PRODUCT(id), product, 3600)
      // }
    }

    return product || null;
  }

  async createProduct(productData: Partial<IProduct>): Promise<IProduct> {
    const product: IProduct = {
      id: CommonUtils.generateId(),
      name: productData.name || '',
      description: productData.description || '',
      category: productData.category || '',
      price: productData.price || 0,
      images: productData.images || [],
      sizes: productData.sizes || [],
      colors: productData.colors || [],
      inventory: productData.inventory || 0,
      sku: productData.sku || CommonUtils.slugify(productData.name || ''),
      ratings: 0,
      reviews: 0,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Persist product into Redis so the product becomes globally visible
    await this.cache.set(cacheKeys.PRODUCT(product.id), product, 0); // persistent
    await this.cache.rpush(cacheKeys.ALL_PRODUCTS, product.id);

    // Invalidate paginated caches
    await this.cache.invalidatePattern('products:list:*');

    return product;
  }

  async updateProduct(
    id: string,
    updates: Partial<IProduct>,
  ): Promise<IProduct | null> {
    const product = await this.getProductById(id);

    if (!product) {
      return null;
    }

    const updated = { ...product, ...updates, updatedAt: new Date() };

    // Update in database
    // await this.executeQuery('UPDATE products SET ... WHERE id = ?', [id, ...])

    // Invalidate cache
    await this.cache.delete(cacheKeys.PRODUCT(id));
    await this.cache.invalidatePattern(
      cacheKeys.PRODUCTS_LIST(1, 1).split(':')[0] + ':*',
    );

    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    // Delete from database
    // await this.executeQuery('DELETE FROM products WHERE id = ?', [id])

    // Invalidate cache
    await this.cache.delete(cacheKeys.PRODUCT(id));
    await this.cache.invalidatePattern(
      cacheKeys.PRODUCTS_LIST(1, 1).split(':')[0] + ':*',
    );

    return true;
  }
}

// Add DatabaseService import
import { DatabaseService } from './user.service.js';
