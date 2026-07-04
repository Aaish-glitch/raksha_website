# Deployment Guide

## Local Development Setup

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 7+
- Python 3.10+
- Docker & Docker Compose (optional)

### Environment Setup

1. Create `.env` file in project root:
```bash
cp .env.example .env
```

2. Update `.env` with your configuration:
```env
# Backend
NODE_ENV=development
BACKEND_PORT=5000
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=fashion_ecommerce
REDIS_HOST=localhost
JWT_SECRET=your-secret-key-change-in-production
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

### Manual Setup

#### Backend
```bash
cd backend
npm install
npm run build
npm run dev
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

#### Python Services
```bash
cd python-services
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python analytics/app.py   # In one terminal
python inventory/app.py   # In another terminal
```

### Database Setup

```bash
# Create database
psql -U postgres -c "CREATE DATABASE fashion_ecommerce;"

# Run migrations (when available)
cd backend
npm run migrate
```

---

## Docker Deployment

### Prerequisites
- Docker
- Docker Compose

### Startup

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Service URLs
- Frontend: http://localhost:3001
- Backend API: http://localhost:5000
- Analytics: http://localhost:8001
- Inventory: http://localhost:8002

### Database Access
```bash
# Connect to PostgreSQL
docker-compose exec postgres psql -U postgres -d fashion_ecommerce

# Connect to Redis
docker-compose exec redis redis-cli
```

---

## Production Deployment

### 1. AWS EC2 Deployment

#### Instance Setup
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Docker
sudo apt install docker.io docker-compose -y
sudo usermod -aG docker $USER

# Clone repository
git clone <repository-url>
cd fashion-ecommerce
```

#### Environment Configuration
```bash
# Create production .env
nano .env
```

#### Start Services
```bash
# Build and start
docker-compose up -d

# Set up SSL with Let's Encrypt
sudo apt install certbot python3-certbot-nginx -y
sudo certbot certonly --standalone -d yourdomain.com
```

### 2. Kubernetes Deployment

#### Prerequisites
- kubectl
- Helm (optional)

#### Create ConfigMaps and Secrets
```bash
# Config
kubectl create configmap app-config --from-file=.env

# Secrets
kubectl create secret generic db-credentials \
  --from-literal=password=your-password

# Create deployments
kubectl apply -f k8s/
```

### 3. Database Setup (Production)

#### PostgreSQL
```bash
# Remote database connection
psql -h db.example.com -U admin -d fashion_ecommerce

# Run migrations
npm run migrate
```

#### Redis Cluster
```bash
# For high availability
# Use AWS ElastiCache or self-managed Redis cluster
# Update REDIS_HOST in environment
```

### 4. SSL/TLS Configuration

```bash
# Generate certificates
certbot certonly --standalone -d example.com

# Update nginx config with SSL certificates
```

### 5. Monitoring & Logging

#### CloudWatch (AWS)
```bash
# Configure CloudWatch logging
# Update docker-compose or k8s config
```

#### Application Logs
```bash
# View logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

---

## Performance Optimization

### Frontend
- Enable gzip compression
- Use CDN for static assets
- Implement code splitting
- Optimize images

### Backend
- Use connection pooling
- Enable Redis caching
- Implement database indexing
- Use read replicas for databases

### Infrastructure
- Use load balancing
- Implement auto-scaling
- Use CDN for assets
- Enable compression

---

## Security Checklist

- [ ] Change default passwords
- [ ] Enable HTTPS/SSL
- [ ] Set strong JWT secret
- [ ] Configure firewall rules
- [ ] Set up WAF (Web Application Firewall)
- [ ] Enable rate limiting
- [ ] Configure CORS properly
- [ ] Regular backups enabled
- [ ] Security updates applied
- [ ] API keys rotated

---

## Troubleshooting

### Database Connection Issues
```bash
# Check PostgreSQL status
docker-compose exec postgres pg_isready

# Check connection
psql -h localhost -U postgres -d fashion_ecommerce
```

### Redis Connection Issues
```bash
# Check Redis status
docker-compose exec redis redis-cli ping

# Clear cache if needed
docker-compose exec redis redis-cli FLUSHALL
```

### API Issues
```bash
# Check backend logs
docker-compose logs backend

# Test API
curl http://localhost:5000/api/v1/health
```

### Frontend Issues
```bash
# Rebuild frontend
docker-compose build frontend
docker-compose up -d frontend

# Clear cache
rm -rf frontend/dist
```

---

## Maintenance

### Regular Tasks
- Monitor logs
- Check disk space
- Update dependencies
- Backup database
- Review security logs
- Performance analysis

### Monthly
- Review error logs
- Update packages
- Security audit
- Performance tuning

### Quarterly
- Load testing
- Disaster recovery test
- Security assessment
- Architecture review

---

## Rollback Procedures

```bash
# Rollback to previous version
docker-compose pull <service>
docker-compose up -d

# Database rollback (if migrations failed)
npm run rollback
```

---

## Support

For deployment issues, contact the DevOps team or refer to:
- Docker documentation: https://docs.docker.com
- PostgreSQL documentation: https://www.postgresql.org/docs
- Redis documentation: https://redis.io/documentation
