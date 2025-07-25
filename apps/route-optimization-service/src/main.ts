import { NestFactory } from '@nestjs/core';
import { RouteOptimizationServiceModule } from './route-optimization-service.module';

async function bootstrap() {
  const app = await NestFactory.create(RouteOptimizationServiceModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
