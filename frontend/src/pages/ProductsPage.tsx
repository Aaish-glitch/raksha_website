import React, { useEffect } from 'react';
import { useProductStore } from '@store/productStore';
import { useCartStore } from '@store/cartStore';
import { ProductCard } from '@components/ProductCard';
import { IProduct } from 'types/index';

export const ProductsPage: React.FC = () => {
  const { products, pagination, getProducts, isLoading } = useProductStore();
  const { addItem } = useCartStore();

  useEffect(() => {
    getProducts(1, 20);
  }, [getProducts]);

  const handleAddToCart = (product: IProduct) => {
    addItem({
      productId: product.id,
      product,
      quantity: 1,
      price: product.discountPrice || product.price,
    });
    alert('Product added to cart!');
  };

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem', background: 'linear-gradient(135deg, #fff8f3 0%, #f5f7ff 100%)', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        <div>
          <p style={{ textTransform: 'uppercase', letterSpacing: '0.3em', color: '#9b5de5', marginBottom: '0.2rem' }}>Curated Collection</p>
          <h2 style={{ margin: 0, fontSize: '2rem' }}>Fresh arrivals for every mood</h2>
        </div>
        <div style={{ background: 'white', padding: '0.8rem 1rem', borderRadius: '999px', boxShadow: '0 10px 25px rgba(0,0,0,0.08)' }}>
          {pagination.total} styles ready to shop
        </div>
      </div>

      {isLoading && <p>Loading products...</p>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>

      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <p>Page {pagination.page} of {pagination.totalPages}</p>
        <div>
          <button
            onClick={() => getProducts(Math.max(1, pagination.page - 1))}
            disabled={pagination.page === 1}
            style={{ marginRight: '1rem', padding: '0.7rem 1rem', borderRadius: '999px', border: '1px solid #ddd', background: 'white', cursor: pagination.page === 1 ? 'not-allowed' : 'pointer' }}
          >
            Previous
          </button>
          <button
            onClick={() => getProducts(pagination.page + 1)}
            disabled={pagination.page >= pagination.totalPages}
            style={{ padding: '0.7rem 1rem', borderRadius: '999px', border: '1px solid #ddd', background: 'white', cursor: pagination.page >= pagination.totalPages ? 'not-allowed' : 'pointer' }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
