import React, { useMemo, useState } from 'react';
import { useAuthStore } from '@store/authStore';
import { productService } from '@services/product.service';
import { IProduct } from 'types/index';

const sampleImages = [
  'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80',
];

const defaultForm = {
  name: '',
  description: '',
  category: 'Women',
  price: '0',
  inventory: '10',
  images: sampleImages[0],
  sizes: 'S,M,L',
  colors: 'Black,White',
};

export const AdminDashboard: React.FC = () => {
  const { user } = useAuthStore();
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [products, setProducts] = useState<IProduct[]>([]);

  const stats = useMemo(() => ({
    totalProducts: products.length,
    totalInventory: products.reduce((sum, product) => sum + product.inventory, 0),
  }), [products]);

  const canAccessAdmin = user?.role === 'admin' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

  if (!canAccessAdmin) {
    return <div style={{ padding: '2rem' }}>Access Denied - Admin only</div>;
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const created = await productService.createProduct({
        name: form.name,
        description: form.description,
        category: form.category,
        price: Number(form.price),
        inventory: Number(form.inventory),
        images: [form.images],
        sizes: form.sizes.split(',').map((item) => item.trim()).filter(Boolean),
        colors: form.colors.split(',').map((item) => item.trim()).filter(Boolean),
      });

      if (created.success) {
        setProducts((current) => [created.data as IProduct, ...current]);
        setForm(defaultForm);
        setMessage('Product added successfully!');
      } else {
        setMessage('Unable to add product right now.');
      }
    } catch (error) {
      setMessage('Unable to add product right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem', background: 'linear-gradient(135deg, #fff8f3 0%, #f5f7ff 100%)', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <div>
          <p style={{ textTransform: 'uppercase', letterSpacing: '0.3em', color: '#9b5de5', marginBottom: '0.25rem' }}>Admin Studio</p>
          <h2 style={{ margin: 0, fontSize: '2rem' }}>Create beautiful products in seconds</h2>
        </div>
        <div style={{ background: 'white', padding: '1rem 1.25rem', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.08)' }}>
          <div style={{ fontSize: '0.9rem', color: '#666' }}>Live Summary</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 700 }}>{stats.totalProducts} products</div>
          <div style={{ fontSize: '0.9rem', color: '#666' }}>{stats.totalInventory} units in stock</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '2rem', marginTop: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ background: 'white', borderRadius: '24px', padding: '1.5rem', boxShadow: '0 15px 35px rgba(0,0,0,0.08)' }}>
          <h3 style={{ marginTop: 0 }}>Add a New Product</h3>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Product name" required style={inputStyle} />
            <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="Short description" rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
            <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} style={inputStyle}>
              <option>Women</option>
              <option>Men</option>
              <option>Accessories</option>
              <option>New In</option>
            </select>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
              <input type="number" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} placeholder="Price" required style={inputStyle} />
              <input type="number" value={form.inventory} onChange={(event) => setForm({ ...form, inventory: event.target.value })} placeholder="Inventory" required style={inputStyle} />
            </div>
            <input value={form.images} onChange={(event) => setForm({ ...form, images: event.target.value })} placeholder="Image URL" style={inputStyle} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
              <input value={form.sizes} onChange={(event) => setForm({ ...form, sizes: event.target.value })} placeholder="Sizes (S,M,L)" style={inputStyle} />
              <input value={form.colors} onChange={(event) => setForm({ ...form, colors: event.target.value })} placeholder="Colors (Black,White)" style={inputStyle} />
            </div>
            <button type="submit" disabled={loading} style={{ padding: '0.9rem 1.2rem', borderRadius: '999px', border: 'none', background: 'linear-gradient(90deg, #ff5f6d, #ffc371)', color: 'white', fontWeight: 700, cursor: 'pointer' }}>
              {loading ? 'Saving...' : 'Publish Product'}
            </button>
            {message ? <div style={{ color: '#0f766e', fontWeight: 600 }}>{message}</div> : null}
          </div>
        </form>

        <div style={{ display: 'grid', gap: '1rem' }}>
          <div style={{ background: 'white', borderRadius: '24px', padding: '1.25rem', boxShadow: '0 15px 35px rgba(0,0,0,0.08)' }}>
            <h3 style={{ marginTop: 0 }}>Suggested images</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              {sampleImages.map((image) => (
                <img key={image} src={image} alt="Fashion preview" style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '12px' }} />
              ))}
            </div>
          </div>
          <div style={{ background: 'white', borderRadius: '24px', padding: '1.25rem', boxShadow: '0 15px 35px rgba(0,0,0,0.08)' }}>
            <h3 style={{ marginTop: 0 }}>Why this works</h3>
            <ul style={{ margin: 0, paddingLeft: '1.1rem', color: '#555', lineHeight: 1.7 }}>
              <li>Fast product entry for your store</li>
              <li>Image-ready cards for a polished catalog</li>
              <li>Inventory and pricing updates in one place</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.85rem 1rem',
  borderRadius: '12px',
  border: '1px solid #e5e7eb',
  fontSize: '1rem',
  boxSizing: 'border-box',
};
