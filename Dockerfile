# Unified Dockerfile for Karyam.ai
# This builds and deploys Backend, Frontend, and Landing as a single service
# All services are exposed through nginx reverse proxy on port 8080

# =============================================================================
# STAGE 1: Build Landing Page (Vite/React)
# =============================================================================
FROM node:18-slim AS landing-builder

WORKDIR /app/landing

# Copy package files
COPY landing/package*.json ./

# Install dependencies
RUN npm install --legacy-peer-deps

# Copy source code
COPY landing/ ./

# Build the application
RUN npm run build

# =============================================================================
# STAGE 2: Build Frontend (Next.js)
# =============================================================================
FROM node:22-slim AS frontend-builder

WORKDIR /app/frontend

# Copy package files
COPY frontend/package*.json ./

# Install dependencies
RUN npm install --legacy-peer-deps

# Copy source code
COPY frontend/ ./

# Build arguments for environment variables
ARG NEXT_PUBLIC_API_URL=/api
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

# Build the Next.js application
RUN rm -f .env* && npm run build

# =============================================================================
# STAGE 3: Build Backend Dependencies
# =============================================================================
FROM python:3.10-slim AS backend-builder

WORKDIR /app/backend

# Install system dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements first to leverage Docker cache
COPY backend/requirements.txt .

# Install dependencies
RUN pip install --no-cache-dir -r requirements.txt

# =============================================================================
# STAGE 4: Production Runtime
# =============================================================================
FROM python:3.10-slim AS production

# Install nginx, Node.js, and system dependencies
RUN apt-get update && apt-get install -y \
    nginx \
    supervisor \
    curl \
    libpq-dev \
    && curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
    && apt-get install -y nodejs \
    && rm -rf /var/lib/apt/lists/*

# Create app directory structure
WORKDIR /app

# Copy Python packages from builder
COPY --from=backend-builder /usr/local/lib/python3.10/site-packages /usr/local/lib/python3.10/site-packages
COPY --from=backend-builder /usr/local/bin /usr/local/bin

# Copy backend source code
COPY backend/ /app/backend/
RUN mkdir -p /app/backend/data

# Copy landing page built files
COPY --from=landing-builder /app/landing/dist /var/www/landing

# Copy frontend built files (Next.js standalone)
COPY --from=frontend-builder /app/frontend/public /app/frontend/public
COPY --from=frontend-builder /app/frontend/.next/standalone /app/frontend/
COPY --from=frontend-builder /app/frontend/.next/static /app/frontend/.next/static

# Copy nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Copy supervisor configuration
COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# Set environment variables
ENV PORT=8080
ENV PYTHONUNBUFFERED=1
ENV NODE_ENV=production

# Expose port
EXPOSE 8080

# Start supervisor (manages nginx, backend, and frontend)
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]
