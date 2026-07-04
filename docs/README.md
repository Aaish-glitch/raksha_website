# 📚 Documentation Index

Welcome to the Raksha Fashion E-Commerce documentation!

## 🚀 Getting Started

- **[Quick Start Guide](QUICKSTART.md)** - Get up and running in 5 minutes
  - Docker setup (recommended)
  - Local development setup
  - Common issues & troubleshooting

## 📖 Main Documentation

- **[README.md](../README.md)** - Project overview and features
- **[API Documentation](API.md)** - Complete API reference
  - User endpoints
  - Product endpoints
  - Order & payment endpoints
  - Admin endpoints
  - Error handling & examples

- **[Architecture Overview](ARCHITECTURE.md)** - System design and technology stack
  - System architecture diagram
  - Component details
  - Data flow
  - High traffic handling
  - Security architecture
  - Scalability & monitoring

- **[Project Structure](PROJECT_STRUCTURE.md)** - File organization
  - Directory layout
  - Key files by feature
  - Environment variables
  - Quick reference

## 🛠️ Development & Deployment

- **[Contributing Guide](CONTRIBUTING.md)** - Code standards and workflow
  - Code standards (TypeScript, React, Python)
  - Git workflow
  - Pull request process
  - Testing & linting
  - Performance guidelines

- **[Deployment Guide](DEPLOYMENT.md)** - Production setup
  - Local development setup
  - Docker deployment
  - AWS EC2 deployment
  - Kubernetes deployment
  - Database setup
  - SSL/TLS configuration
  - Performance optimization
  - Security checklist
  - Troubleshooting
  - Maintenance tasks

## 📋 Feature Breakdown

### Core Features
- ✅ Product Catalog with Search & Filtering
- ✅ User Authentication (JWT)
- ✅ Shopping Cart
- ✅ Order Management
- ✅ Payment Processing (Stripe)
- ✅ Admin Dashboard
- ✅ Inventory Management
- ✅ Analytics & Reporting

### Tech Stack
- **Backend**: Node.js, TypeScript, Express.js, PostgreSQL, Redis
- **Frontend**: React, TypeScript, Zustand, Stripe
- **Python Services**: Flask, Analytics, Inventory Management
- **DevOps**: Docker, Docker Compose

## 🔍 Quick Reference

### Key Files
| Feature | File |
|---------|------|
| User Authentication | `backend/src/utils/auth.ts` |
| Product Service | `backend/src/services/product.service.ts` |
| Orders & Payments | `backend/src/services/order.service.ts` |
| Admin Features | `backend/src/controllers/admin.controller.ts` |
| Frontend Store | `frontend/src/store/` |
| API Client | `frontend/src/services/api.service.ts` |

### Port Mapping
| Service | Port | URL |
|---------|------|-----|
| Frontend | 3001 | http://localhost:3001 |
| Backend API | 5000 | http://localhost:5000 |
| Analytics | 8001 | http://localhost:8001 |
| Inventory | 8002 | http://localhost:8002 |
| PostgreSQL | 5432 | localhost:5432 |
| Redis | 6379 | localhost:6379 |

### Commands
```bash
# Development
npm run dev                    # Start all services
npm run dev:backend          # Backend only
npm run dev:frontend         # Frontend only

# Docker
docker-compose up -d         # Start all services
docker-compose down          # Stop all services
docker-compose logs -f       # View logs

# Testing & Linting
npm test                     # Run tests
npm run lint                 # Lint code
npm run lint:fix             # Auto-fix linting issues

# Build & Deploy
npm run build                # Build project
docker-compose up -d --build # Rebuild and start Docker
```

## 🎯 Development Workflow

1. **Setup**: Follow [Quick Start Guide](QUICKSTART.md)
2. **Development**: Write code following [Contributing Guide](CONTRIBUTING.md)
3. **Testing**: Run tests and linting
4. **Deployment**: Use [Deployment Guide](DEPLOYMENT.md)
5. **Monitoring**: Check logs and metrics

## 🔒 Security

- JWT-based authentication
- Bcrypt password hashing
- Redis session management
- Stripe secure payment processing
- Rate limiting on API
- Input validation & sanitization
- CORS configuration
- Role-based access control (Admin/User)

## 📈 Performance Features

- Redis caching for products, users, orders
- Pagination for large datasets
- Database indexing
- Connection pooling
- Rate limiting (100 req/15 min)
- Horizontal scaling ready
- Docker containerization

## 🚨 Troubleshooting

| Issue | Solution |
|-------|----------|
| Database won't connect | Check PostgreSQL is running, verify .env config |
| Redis error | Ensure Redis is running, check port 6379 |
| Port in use | Kill process on port or change PORT in .env |
| Module not found | Run `npm install` or clear `node_modules` |
| API 401 error | Check JWT token is valid, re-login if needed |

See [Deployment Guide](DEPLOYMENT.md) for more troubleshooting.

## 📞 Support

- 📖 Read the documentation first
- 🐛 Check [Deployment Guide](DEPLOYMENT.md) troubleshooting section
- 💬 Review [Contributing Guide](CONTRIBUTING.md) for standards
- 🔍 Check logs: `docker-compose logs -f service-name`

## ✨ What's Next?

1. Read the [Quick Start Guide](QUICKSTART.md)
2. Set up your local environment
3. Review the [API Documentation](API.md)
4. Check the [Architecture Overview](ARCHITECTURE.md)
5. Follow [Contributing Guide](CONTRIBUTING.md) for code standards
6. Deploy using [Deployment Guide](DEPLOYMENT.md)

---

**Happy Coding! 🎉**

For the latest information, always refer to the relevant documentation file.
