FROM node:20 AS builder

WORKDIR /app

COPY package.json ./
COPY package-lock.json ./
COPY nest-cli.json ./
COPY tsconfig*.json ./

RUN npm install

COPY apps/points-service ./apps/points-service
COPY libs ./libs

RUN npm run build -- points-service

COPY . .

FROM node:20-alpine

WORKDIR /app

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3001

CMD ["node", "dist/apps/points-service/main.js"]
