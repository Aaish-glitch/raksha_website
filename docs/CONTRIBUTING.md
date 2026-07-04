# Contributing to Raksha Fashion E-Commerce

Thank you for your interest in contributing to the Raksha Fashion E-Commerce project!

## Code Standards

### TypeScript/Node.js Backend
- Use TypeScript strict mode
- Follow SOLID principles:
  - **S**ingle Responsibility Principle
  - **O**pen/Closed Principle
  - **L**iskov Substitution Principle
  - **I**nterface Segregation Principle
  - **D**ependency Inversion Principle
- Use async/await over callbacks
- Implement proper error handling
- Add meaningful type annotations

### React/TypeScript Frontend
- Use functional components with hooks
- Keep components focused and reusable
- Use TypeScript for type safety
- Follow React best practices
- Implement proper error boundaries

### Python Services
- Follow PEP 8 style guide
- Use type hints for functions
- Implement proper logging
- Use meaningful variable names
- Add docstrings to functions

## Git Workflow

1. Create a feature branch: `git checkout -b feature/feature-name`
2. Commit changes: `git commit -am "Add feature"`
3. Push to branch: `git push origin feature/feature-name`
4. Submit a Pull Request

## Commit Message Guidelines

- Use present tense ("Add feature" not "Added feature")
- Use imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters or less
- Reference issues and pull requests liberally after the first line

## Running Tests

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test

# Python tests (when available)
cd python-services
python -m pytest
```

## Linting

```bash
# Backend
cd backend
npm run lint:fix

# Frontend
cd frontend
npm run lint:fix
```

## Pull Request Process

1. Update documentation
2. Add tests for new features
3. Pass all tests and linting
4. Update README if needed
5. Request review from maintainers

## Architecture Guidelines

### Backend Architecture
```
src/
├── controllers/   # Request handlers
├── services/      # Business logic
├── models/        # Database models
├── middleware/    # Express middleware
├── routes/        # API routes
├── utils/         # Helper functions
├── config/        # Configuration
└── interfaces/    # TypeScript interfaces
```

### Database Schema
- Use meaningful column names
- Add constraints for data integrity
- Create indexes for frequently queried columns
- Use appropriate data types

### Caching Strategy
- Cache product listings (1 hour)
- Cache user profiles (2 hours)
- Cache product details (1 hour)
- Invalidate cache on updates

## Performance Guidelines

1. **Backend**
   - Implement pagination for large datasets
   - Use Redis caching for frequently accessed data
   - Optimize database queries
   - Use connection pooling

2. **Frontend**
   - Code splitting for routes
   - Lazy load components
   - Optimize images
   - Minify CSS/JS in production

3. **Database**
   - Index frequently queried columns
   - Use prepared statements
   - Implement query optimization

## Security Guidelines

1. Validate all user inputs
2. Use parameterized queries to prevent SQL injection
3. Implement rate limiting
4. Use HTTPS in production
5. Securely store sensitive data (API keys, passwords)
6. Implement proper authentication and authorization
7. Add CSRF protection

## Documentation

- Update API documentation when adding endpoints
- Add comments for complex logic
- Keep README.md up to date
- Document environment variables

## Questions?

Open an issue or contact the maintainers.

Thank you for contributing!
