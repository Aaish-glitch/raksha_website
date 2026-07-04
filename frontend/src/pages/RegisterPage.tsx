import React, { useState } from 'react';
import { useAuthStore } from '@store/authStore';
import { useNavigate } from 'react-router-dom';

export const RegisterPage: React.FC = () => {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  });
  const { register, isLoading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      await register(form.email, form.password, form.firstName, form.lastName);
      navigate('/');
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  return (
    <div style={{ maxWidth: '460px', margin: '3rem auto', padding: '2rem', borderRadius: '24px', boxShadow: '0 15px 35px rgba(0,0,0,0.08)', background: 'white' }}>
      <h2 style={{ marginTop: 0 }}>Create your account</h2>
      <p style={{ color: '#666', marginTop: '-0.25rem' }}>Join Raksha and start shopping instantly.</p>
      {error ? <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div> : null}
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label htmlFor="firstName">First name</label>
              <input id="firstName" value={form.firstName} onChange={(event) => setForm({ ...form, firstName: event.target.value })} required style={inputStyle} />
            </div>
            <div>
              <label htmlFor="lastName">Last name</label>
              <input id="lastName" value={form.lastName} onChange={(event) => setForm({ ...form, lastName: event.target.value })} required style={inputStyle} />
            </div>
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required style={inputStyle} />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input id="password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required style={inputStyle} />
          </div>
          <button type="submit" disabled={isLoading} style={{ padding: '0.9rem 1rem', borderRadius: '999px', border: 'none', background: 'linear-gradient(90deg, #ff5f6d, #ffc371)', color: 'white', fontWeight: 700, cursor: isLoading ? 'not-allowed' : 'pointer' }}>
            {isLoading ? 'Creating account...' : 'Register'}
          </button>
        </div>
      </form>
      <p style={{ textAlign: 'center', marginTop: '1rem' }}>
        Already have an account? <a href="/login">Login</a>
      </p>
    </div>
  );
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.8rem 1rem',
  marginTop: '0.35rem',
  borderRadius: '12px',
  border: '1px solid #e5e7eb',
  boxSizing: 'border-box',
};
