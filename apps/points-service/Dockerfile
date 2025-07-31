
FROM node:20-alpine AS builder

WORKDIR /app


COPY package*.json ./
COPY nest-cli.json ./
COPY tsconfig*.json ./


COPY apps ./apps
COPY libs ./libs

RUN npm install --legacy-peer-deps
RUN npm run build points-service


FROM node:18-alpine

WORKDIR /app

COPY --from=builder /app/dist/apps/points-service ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./

EXPOSE 3001

CMD ["node", "dist/main.js"]
