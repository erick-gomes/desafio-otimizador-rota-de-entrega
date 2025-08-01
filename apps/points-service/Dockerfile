FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --legacy-peer-deps

COPY . .

RUN npm run build points-service

EXPOSE 3001

CMD ["node", "dist/apps/points-service/main.js"]
