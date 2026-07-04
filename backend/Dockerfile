# Backend Dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy backend package files
COPY backend/package.json ./

# Install dependencies (including dev dependencies for TypeScript compilation)
RUN npm install --include=dev

# Copy source code
COPY backend/src ./src

# Copy TypeScript config
COPY backend/tsconfig.json ./

# Build TypeScript
RUN npm run build

EXPOSE 5000

CMD ["npm", "start"]
