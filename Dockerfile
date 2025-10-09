# Use Node 20 (compatible with SWC and Nx)
FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm install -g nx @nestjs/cli

# Install all dependencies
COPY . .
RUN npm install

# Build stage per service
ARG SERVICE_NAME
RUN npx nx build $SERVICE_NAME --prod

# Production image
FROM node:20-alpine AS production
WORKDIR /app

# Copy built service output
ARG SERVICE_NAME
COPY --from=base /app/dist/apps/$SERVICE_NAME ./dist
COPY --from=base /app/package*.json ./
RUN npm install --omit=dev

# Run service
CMD ["node", "dist/main.js"]
