# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Option 1: Docker (Recommended)

#### Prerequisites
- Docker Desktop installed
- 8GB RAM minimum

#### Steps
```bash
# 1. Clone repository
git clone <repository-url>
cd fashion-ecommerce

# 2. Copy environment file
cp .env.example .env

# 3. Start all services
docker-compose up -d

# 4. Wait for services to be ready (30-60 seconds)
docker-compose ps

# 5. Access the application
# Frontend: http://localhost:3001
# Backend API: http://localhost:5000
# API Docs: http://localhost:5000/api/v1
```

#### Troubleshooting
```bash
# View logs
docker-compose logs -f backend

# Stop all services
docker-compose down

# Rebuild services
docker-compose build --no-cache
docker-compose up -d
```

---

### Option 2: Local Development

#### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 7+
- Python 3.10+

#### Backend Setup
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Build TypeScript
npm run build

# Start development server
npm run dev

# Server runs on http://localhost:5000
```

#### Frontend Setup
```bash
# Open new terminal
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# App runs on http://localhost:3001
```

#### Python Services Setup
```powershell
# Open new terminal
cd python-services

# Create virtual environment
python -m venv venv
venv\Scripts\Activate.ps1

# Install dependencies
pip install -r requirements.txt

# Start both services with the Windows launcher
./start-services.ps1
```

Or run them manually in separate terminals:
```powershell
uvicorn analytics.app:app --host 0.0.0.0 --port 8001
uvicorn inventory.app:app --host 0.0.0.0 --port 8002
```

#### Database Setup
```bash
# Create database
psql -U postgres -c "CREATE DATABASE fashion_ecommerce;"

# Optional: Create tables (migrations not yet implemented)
```

---

## 📝 First Steps

### 1. Create Your First Product (Admin)

1. Register as admin:
   - Endpoint: `POST /api/v1/users/register`
   - Update `role` to `'admin'` in database (manual step)

2. Create product:
   ```bash
   curl -X POST http://localhost:5000/api/v1/products \
     -H "Authorization: Bearer <your-token>" \
     -H "Content-Type: application/json" \
     -d '{
       "name": "T-Shirt",
       "description": "Comfortable cotton t-shirt",
       "category": "Shirts",
       "price": 29.99,
       "images": ["image-url"],
       "sizes": ["S", "M", "L", "XL"],
       "colors": ["Red", "Blue", "Black"],
       "inventory": 100
     }'
   ```

### 2. Test User Registration

```bash
curl -X POST http://localhost:5000/api/v1/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

### 3. Test Product Browsing

```bash
curl http://localhost:5000/api/v1/products?page=1&limit=10
```

### 4. Test Checkout Flow

1. Create order
2. Create payment intent
3. Confirm payment (requires Stripe test keys in `.env`)

---

## 🔧 Configuration

### Environment Variables

Update `.env` with:

```env
# Backend
NODE_ENV=development
BACKEND_PORT=5000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=fashion_ecommerce
DB_USER=postgres
DB_PASSWORD=postgres

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# JWT
JWT_SECRET=your-super-secret-key-change-in-production
JWT_EXPIRE=7d

# Stripe (Get keys from https://dashboard.stripe.com)
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

# Frontend
FRONTEND_URL=http://localhost:3001
```

### Database Setup (Manual)

```sql
-- After creating database, run migrations when available
-- For now, use:
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  firstName VARCHAR(255),
  lastName VARCHAR(255),
  role VARCHAR(50) DEFAULT 'user',
  createdAt TIMESTAMP DEFAULT NOW()
);

CREATE TABLE products (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2),
  inventory INT,
  category VARCHAR(100),
  createdAt TIMESTAMP DEFAULT NOW()
);
```

---

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

### API Testing with cURL
```bash
# Health check
curl http://localhost:5000/health

# Get products
curl http://localhost:5000/api/v1/products

# Login
curl -X POST http://localhost:5000/api/v1/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

### Postman Collection
Create a Postman collection with these endpoints:
- `POST /users/register`
- `POST /users/login`
- `GET /products`
- `POST /orders`
- `POST /orders/payment`

---

## 📚 Documentation

- **API Documentation**: See `docs/API.md`
- **Architecture**: See `docs/ARCHITECTURE.md`
- **Contributing**: See `docs/CONTRIBUTING.md`
- **Deployment**: See `docs/DEPLOYMENT.md`
- **Project Structure**: See `docs/PROJECT_STRUCTURE.md`

---

## 🐛 Common Issues

### Database Connection Error
```bash
# Check PostgreSQL is running
psql -U postgres -c "SELECT version();"

# Create database if not exists
createdb fashion_ecommerce
```

### Redis Connection Error
```bash
# Check Redis is running
redis-cli ping

# Should return: PONG
```

### Port Already in Use
```bash
# Kill process on port
# macOS/Linux:
lsof -i :5000
kill -9 <PID>

# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Module Not Found
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 📞 Need Help?

1. Check documentation in `docs/` folder
2. Review API.md for endpoint details
3. Check logs:
   ```bash
   docker-compose logs backend
   docker-compose logs frontend
   ```
4. Review error messages in browser console

---

## ✅ Next Steps

1. ✅ Set up local environment
2. ✅ Create test products
3. ✅ Test user registration/login
4. ✅ Test shopping cart
5. ✅ Configure Stripe for payments
6. ✅ Deploy to staging
7. ✅ Performance testing
8. ✅ Production deployment

---

## 🎉 You're Ready!

Your fashion e-commerce platform is ready for development. Start exploring the codebase and customize it to your needs!

Happy coding! 🚀
