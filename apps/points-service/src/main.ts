import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport } from '@nestjs/microservices';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  // Criando apenas o microserviço TCP
  const app = await NestFactory.createMicroservice(AppModule, {
    transport: Transport.TCP,
    options: {
      host: '0.0.0.0',
      port: Number(process.env.TCP_PORT) || 3002,
    },
  });

  app.useGlobalPipes(new ValidationPipe());

  await app.listen();
  console.log(`Points Service TCP rodando na porta ${process.env.TCP_PORT || 3002}`);
}
bootstrap();