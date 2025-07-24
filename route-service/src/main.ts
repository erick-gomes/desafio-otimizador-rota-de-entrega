import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: 0, // TCP transport
      options: {
        host: '0.0.0.0',
        port: 3002, // ou PORT no .env, se preferir
      },
    },
  );

  await app.listen();
  console.log('🚀 Route Optimization Microservice is running on TCP port 3002');
}
void bootstrap();
