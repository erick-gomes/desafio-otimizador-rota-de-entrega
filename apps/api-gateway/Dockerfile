# Etapa de build
FROM node:20 AS builder

WORKDIR /app

COPY package.json ./
COPY package-lock.json ./
COPY nest-cli.json ./
COPY tsconfig*.json ./

RUN npm install

COPY apps/api-gateway ./apps/api-gateway
COPY libs ./libs

RUN npm run build -- api-gateway


FROM node:20-alpine

WORKDIR /app

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000

CMD ["node", "dist/apps/api-gateway/main.js"]
