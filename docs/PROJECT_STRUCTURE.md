# Project Structure Summary

## Root Directory
```
fashion-ecommerce/
├── .github/
│   └── copilot-instructions.md      # Copilot setup guide
├── backend/                          # Node.js/TypeScript API
│   ├── src/
│   │   ├── app.ts                   # Express app factory
│   │   ├── index.ts                 # Server entry point
│   │   ├── controllers/
│   │   │   ├── user.controller.ts
│   │   │   ├── product.controller.ts
│   │   │   ├── order.controller.ts
│   │   │   └── admin.controller.ts
│   │   ├── services/
│   │   │   ├── user.service.ts
│   │   │   ├── product.service.ts
│   │   │   ├── order.service.ts
│   │   │   └── payment.service.ts
│   │   ├── middleware/
│   │   │   ├── auth.ts
│   │   │   ├── error.ts
│   │   │   └── common.ts
│   │   ├── routes/
│   │   │   ├── user.routes.ts
│   │   │   ├── product.routes.ts
│   │   │   ├── order.routes.ts
│   │   │   └── admin.routes.ts
│   │   ├── config/
│   │   │   ├── index.ts             # Configuration
│   │   │   ├── redis.ts             # Redis setup
│   │   │   └── logger.ts            # Logging
│   │   ├── utils/
│   │   │   ├── response.ts
│   │   │   ├── auth.ts
│   │   │   └── common.ts
│   │   ├── interfaces/
│   │   │   └── index.ts
│   │   └── models/                  # Database models (stub)
│   ├── dist/                        # Compiled output
│   ├── package.json
│   ├── tsconfig.json
│   ├── Dockerfile
│   └── .eslintrc.js
│
├── frontend/                         # React/TypeScript UI
│   ├── src/
│   │   ├── App.tsx                  # Main app component
│   │   ├── main.tsx                 # Entry point
│   │   ├── components/
│   │   │   ├── Header.tsx
│   │   │   ├── ProductCard.tsx
│   │   │   └── Footer.tsx
│   │   ├── pages/
│   │   │   ├── LoginPage.tsx
│   │   │   ├── ProductsPage.tsx
│   │   │   └── AdminDashboard.tsx
│   │   ├── services/
│   │   │   ├── api.service.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── product.service.ts
│   │   │   └── order.service.ts
│   │   ├── store/
│   │   │   ├── authStore.ts
│   │   │   ├── productStore.ts
│   │   │   └── cartStore.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── utils/
│   │   │   ├── helpers.ts
│   │   │   └── ProtectedRoute.tsx
│   │   └── styles/
│   │       └── index.css
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   ├── vite.config.ts
│   ├── nginx.conf
│   └── Dockerfile
│
├── python-services/                 # Python microservices
│   ├── analytics/
│   │   ├── app.py                   # Analytics service
│   │   └── Dockerfile
│   ├── inventory/
│   │   ├── app.py                   # Inventory service
│   │   └── Dockerfile
│   ├── requirements.txt
│   └── README.md
│
├── docs/                            # Documentation
│   ├── API.md                       # API documentation
│   ├── ARCHITECTURE.md              # Architecture overview
│   ├── CONTRIBUTING.md              # Contributing guidelines
│   └── DEPLOYMENT.md                # Deployment guide
│
├── .env.example                     # Environment variables template
├── .gitignore                       # Git ignore rules
├── docker-compose.yml               # Docker Compose configuration
├── package.json                     # Root package.json
└── README.md                        # Project README
```

## Key Files by Feature

### Authentication
- Backend: `backend/src/utils/auth.ts`, `backend/src/middleware/auth.ts`
- Frontend: `frontend/src/services/auth.service.ts`, `frontend/src/store/authStore.ts`

### Products Management
- Backend: `backend/src/services/product.service.ts`, `backend/src/controllers/product.controller.ts`
- Frontend: `frontend/src/services/product.service.ts`, `frontend/src/store/productStore.ts`

### Orders & Payment
- Backend: `backend/src/services/order.service.ts`, `backend/src/services/payment.service.ts`
- Frontend: `frontend/src/services/order.service.ts`, `frontend/src/store/cartStore.ts`

### Admin Features
- Backend: `backend/src/controllers/admin.controller.ts`
- Frontend: `frontend/src/pages/AdminDashboard.tsx`

### Caching & Performance
- Backend: `backend/src/config/redis.ts` (Redis cache service)
- Middleware: Rate limiting in `backend/src/app.ts`

### Analytics
- Python: `python-services/analytics/app.py`

### Inventory
- Python: `python-services/inventory/app.py`

## Environment Variables

See `.env.example` for complete list. Key variables:
- Database: `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`
- Cache: `REDIS_HOST`, `REDIS_PORT`
- Auth: `JWT_SECRET`, `JWT_EXPIRE`
- Payment: `STRIPE_PUBLIC_KEY`, `STRIPE_SECRET_KEY`
- Services: `PYTHON_SERVICE_URL`

## Quick Start

```bash
# Development
npm run dev

# Production with Docker
docker-compose up -d

# Individual services
npm run dev:backend
npm run dev:frontend

# Python services
cd python-services
python analytics/app.py
```

## Testing

```bash
npm run test
npm test:backend
npm test:frontend
```

## Linting

```bash
npm run lint
npm run lint:fix
```

## Building

```bash
npm run build
docker-compose up -d --build
```
