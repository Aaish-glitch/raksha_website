import { setTimeout as delay } from 'node:timers/promises';

const backendUrl = process.env.BACKEND_URL || 'http://localhost:5000';
const inventoryUrl = process.env.INVENTORY_URL || 'http://localhost:8002';
const demoEmail = process.env.SMOKE_EMAIL || 'smoke@example.com';
const demoPassword = process.env.SMOKE_PASSWORD || 'password123';

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}): ${JSON.stringify(body)}`);
  }
  return body;
}

async function main() {
  console.log('Running smoke test...');

  const health = await requestJson(`${inventoryUrl}/api/v1/inventory/health`);
  console.log('Inventory health:', health.status || health.success);

  const registerRes = await requestJson(`${backendUrl}/api/v1/users/register`, {
    method: 'POST',
    body: JSON.stringify({
      email: demoEmail,
      password: demoPassword,
      firstName: 'Smoke',
      lastName: 'Tester',
    }),
  });
  const token = registerRes?.data?.token;
  if (!token) {
    throw new Error('Login did not return a token');
  }

  const productRes = await requestJson(`${backendUrl}/api/v1/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      name: 'Smoke Test Dress',
      description: 'Created by the smoke test',
      category: 'Women',
      price: 89,
      inventory: 12,
      images: ['https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80'],
      sizes: ['S', 'M', 'L'],
      colors: ['Black'],
    }),
  });

  const product = productRes?.data;
  if (!product?.id) {
    throw new Error('Product creation did not return a product');
  }

  const orderRes = await requestJson(`${backendUrl}/api/v1/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      items: [{ productId: product.id, quantity: 2, price: product.price }],
      shippingAddress: {
        street: '123 Test St',
        city: 'Toronto',
        state: 'ON',
        zipCode: 'M5V 1A1',
        country: 'CA',
      },
      totalAmount: product.price * 2,
    }),
  });

  const order = orderRes?.data;
  if (!order?.id) {
    throw new Error('Order creation did not return an order');
  }

  await delay(500);
  const inventoryRes = await requestJson(`${inventoryUrl}/api/v1/inventory/${product.id}`);
  console.log('Inventory after order:', inventoryRes.data);
  console.log('Smoke test passed.');
}

main().catch((error) => {
  console.error('Smoke test failed:', error.message);
  process.exit(1);
});
