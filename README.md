# Raksha Fashion - E-Commerce Website

A comprehensive, high-performance fashion e-commerce platform built with Node.js, TypeScript, React, and Python services.

## Features

### Core Features
- 🛍️ Dynamic product catalog with filtering and search
- 👤 User authentication with JWT and OAuth2
- 💳 Integrated payment gateway (Stripe)
- 📊 Admin dashboard for inventory management
- 📈 Analytics and reporting (Python services)
- 🚀 High-traffic handling with Redis caching
- 🔐 Secure user authentication and data protection
- 📱 Responsive design for all devices

### Admin Features
- Complete inventory management
- Order tracking and fulfillment
- User management
- Sales analytics and reports
- Payment processing
- Promotional tools

### Technology Stack

**Backend**
- Node.js with Express.js
- TypeScript for type safety
- PostgreSQL for data persistence
- Redis for caching
- JWT for authentication

**Frontend**
- React with TypeScript
- Redux/Context API for state management
- Responsive CSS/Tailwind CSS
- REST API integration

**Python Services**
- Analytics and reporting
- Inventory optimization
- Data processing

**DevOps**
- Docker containerization
- Docker Compose for orchestration
- Environment configuration

## Project Structure

```
fashion-ecommerce/
├── backend/                    # Node.js/TypeScript API
│   ├── src/
│   │   ├── controllers/       # Request handlers
│   │   ├── services/          # Business logic
│   │   ├── models/            # Database models
│   │   ├── middleware/        # Express middleware
│   │   ├── routes/            # API routes
│   │   ├── utils/             # Helper functions
│   │   ├── config/            # Configuration
│   │   └── index.ts           # Entry point
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                   # React/TypeScript UI
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API services
│   │   ├── store/             # State management
│   │   ├── styles/            # Global styles
│   │   └── App.tsx            # Main component
│   ├── package.json
│   └── vite.config.ts
│
├── python-services/           # Python microservices
│   ├── analytics/             # Analytics service
│   ├── inventory/             # Inventory management
│   ├── requirements.txt
│   └── README.md
│
├── docker-compose.yml         # Docker orchestration
├── .env.example               # Environment variables template
└── docs/                      # Documentation
```

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.10+
- Redis 7+ (optional for local demo mode, recommended for full caching)
- PostgreSQL 14+ (optional for full database-backed mode)
- Docker (optional)

### Local Development Without Docker

You do not need to log in to view the storefront. Login is only needed if you want to register, browse as a customer, or access the admin area.

1. Install dependencies
```bash
cd c:\Aishwarya\Raksha website
npm install
cd backend && npm install
cd ../frontend && npm install
```

2. Start the backend
```bash
cd ../backend
npm run dev
```

3. Start the frontend in a second terminal
```bash
cd ../frontend
npm run dev
```

4. Open the app
- Frontend: http://localhost:3001
- Backend API: http://localhost:5000
- Login: http://localhost:3001/login
- Register: http://localhost:3001/register
- Admin: http://localhost:3001/admin

### Start Python Services
Open two more terminals:

```bash
cd c:\Aishwarya\Raksha website\python-services\analytics
python app.py
```

```bash
cd c:\Aishwarya\Raksha website\python-services\inventory
python app.py
```

### Start Redis Locally
Redis is free and open source. You do not need to pay for it to run locally.

On Windows, the easiest options are:

- Install Redis from the official Redis website or via winget if available
- Or run it with Docker if Docker is already working

Example with Docker:
```bash
docker run --name raksha-redis -p 6379:6379 -d redis:7
```

If Redis is not running, the app can still start in a demo mode, but caching and some Redis-backed features may be unavailable.

### Docker Setup

```bash
docker-compose up -d
```

## API Documentation

Full API documentation is available in [docs/API.md](docs/API.md)

## Admin Dashboard

Access the admin dashboard at: `http://localhost:3000/admin`
- Default credentials in `.env` file (change in production)

## Contributing

Please follow the coding standards outlined in [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md)

## License

MIT License

## Support

For support, email support@rakshafashion.com
