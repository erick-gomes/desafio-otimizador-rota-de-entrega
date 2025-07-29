FROM node:20-alpine

WORKDIR /app

# Instala dependências da raiz
COPY package*.json ./
RUN npm install

# Copia e instala dependências do serviço
WORKDIR /app/apps/points-service
COPY apps/points-service/package*.json ./
RUN npm install

# Volta para a raiz e copia todo o restante do projeto
WORKDIR /app
COPY . .

# Build do serviço específico
RUN npm run build points-service

EXPOSE 3002

WORKDIR /app/apps/points-service
CMD ["npm", "run", "start:prod"]