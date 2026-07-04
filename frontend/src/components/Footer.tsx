import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer style={{ padding: '2rem', backgroundColor: '#f5f5f5', marginTop: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
          <div>
            <h4>About Us</h4>
            <p>Raksha Fashion - Your Ultimate Fashion Destination</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li><a href="/">Home</a></li>
              <li><a href="/products">Shop</a></li>
              <li><a href="/about">About</a></li>
            </ul>
          </div>
          <div>
            <h4>Customer Service</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/returns">Returns</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <p>Email: support@rakshafashion.com</p>
            <p>Phone: +1 (555) 123-4567</p>
          </div>
        </div>
        <hr />
        <p style={{ textAlign: 'center', marginTop: '1rem' }}>
          &copy; 2024 Raksha Fashion. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
