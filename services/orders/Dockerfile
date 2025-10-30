# syntax=docker/dockerfile:1
FROM node:20-alpine AS base

WORKDIR /app
COPY package.json ./
RUN npm install || true # placeholder; replace with actual install command

COPY src ./src
CMD ["node", "src/index.js"]
