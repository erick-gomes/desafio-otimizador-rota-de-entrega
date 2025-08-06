FROM node:20 AS builder

WORKDIR /app

COPY package.json ./
COPY package-lock.json ./
COPY nest-cli.json ./
COPY tsconfig*.json ./

RUN npm install

COPY apps/route-optimization-service ./apps/route-optimization-service
COPY libs ./libs

RUN npm run build -- route-optimization-service


FROM node:20-alpine

WORKDIR /app

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3002

CMD ["node", "dist/apps/route-optimization-service/main.js"]
