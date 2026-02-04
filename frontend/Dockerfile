# Frontend Dockerfile for Karyam.ai (Next.js)
# Using Node.js 22 LTS as required by Next.js 16.x (needs Node.js >=20.9.0)
FROM node:22-slim AS builder

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --legacy-peer-deps

# Copy source code
COPY . .

# Build arguments for environment variables
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

# Build the Next.js application
RUN npm run build

# Production stage - also using Node.js 22
FROM node:22-slim AS runner

WORKDIR /app

# Set NODE_ENV to production
ENV NODE_ENV=production

# Copy necessary files from builder
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

# Expose port (Cloud Run sets PORT env var)
ENV PORT=8080
EXPOSE 8080

# Start the Next.js server
CMD ["node", "server.js"]

