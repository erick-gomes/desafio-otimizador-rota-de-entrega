FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY nest-cli.json ./

RUN npm install

COPY . .

RUN npm run build points-service

EXPOSE 3002

CMD ["node", "dist/apps/points-service/main.js"]