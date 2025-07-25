import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport } from '@nestjs/microservices';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  // Criando a aplicação HTTP
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());

  // Configurando o microserviço TCP
  app.connectMicroservice({
    transport: Transport.TCP,
    options: {
      host: '0.0.0.0',
      port: Number(process.env.TCP_PORT) || 3002,
    },
  });

  // Iniciando ambos os serviços
  await app.startAllMicroservices();
  await app.listen(Number(process.env.PORT) || 3001, '0.0.0.0', () => {
    console.log(`Points Service HTTP rodando na porta ${process.env.PORT || 3001}`);
    console.log(`Points Service TCP rodando na porta ${process.env.TCP_PORT || 3002}`);
  });
}
bootstrap();