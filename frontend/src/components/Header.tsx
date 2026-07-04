import React from 'react';
import { useAuthStore } from '@store/authStore';
import { useCartStore } from '@store/cartStore';

export const Header: React.FC = () => {
  const { user, logout } = useAuthStore();
  const { getTotalItems } = useCartStore();

  return (
    <header style={{ padding: '1rem', borderBottom: '1px solid #ccc' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Raksha Fashion</h1>
        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <a href="/">Home</a>
          <a href="/products">Shop</a>
          <a href="/cart">Cart ({getTotalItems()})</a>
          {user ? (
            <>
              <span>Welcome, {user.firstName}</span>
              {user.role === 'admin' && <a href="/admin">Admin</a>}
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <a href="/login">Login</a>
              <a href="/register">Register</a>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};
