FROM node:22-slim AS build
WORKDIR /app
COPY apps/api/package*.json ./
RUN npm ci
COPY apps/api/tsconfig*.json ./
COPY apps/api/src src
RUN npm run build

FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production
COPY apps/api/package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist dist
EXPOSE 8000
CMD ["node", "dist/main.js"]
