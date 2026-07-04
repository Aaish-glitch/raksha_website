import React from 'react';
import { formatPrice, calculateDiscount } from '@utils/helpers';
import { IProduct } from 'types/index';

interface ProductCardProps {
  product: IProduct;
  onAddToCart?: (product: IProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const discount = product.discountPrice
    ? calculateDiscount(product.price, product.discountPrice)
    : 0;

  return (
    <div style={{ border: '1px solid #eee', padding: '1rem', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.06)', background: 'white' }}>
      <img
        src={product.images[0] || 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80'}
        alt={product.name}
        style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '14px' }}
      />
      <div style={{ marginTop: '0.9rem' }}>
        <div style={{ color: '#9b5de5', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em' }}>{product.category}</div>
        <h3 style={{ margin: '0.25rem 0', fontSize: '1.1rem' }}>{product.name}</h3>
        <p style={{ color: '#666', fontSize: '0.92rem', minHeight: '44px' }}>{product.description || 'Freshly curated fashion piece.'}</p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.7rem' }}>
          <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
            {formatPrice(product.discountPrice || product.price)}
          </span>
          {discount > 0 && (
            <span style={{ color: 'red', fontWeight: 700 }}>
              {discount}% OFF
            </span>
          )}
        </div>
        <p style={{ color: '#666', fontSize: '0.9rem', marginTop: '0.35rem' }}>
          Stock: {product.inventory > 0 ? 'Available' : 'Out of Stock'}
        </p>
        <button
          onClick={() => onAddToCart?.(product)}
          disabled={product.inventory === 0}
          style={{
            width: '100%',
            padding: '0.75rem',
            marginTop: '0.9rem',
            background: product.inventory > 0 ? 'linear-gradient(90deg, #ff5f6d, #ffc371)' : '#ccc',
            color: 'white',
            border: 'none',
            borderRadius: '999px',
            cursor: product.inventory > 0 ? 'pointer' : 'not-allowed',
            fontWeight: 700,
          }}
        >
          {product.inventory > 0 ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
};
