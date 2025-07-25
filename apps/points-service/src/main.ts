import { NestFactory } from '@nestjs/core';
import { PointsServiceModule } from './points-service.module';

async function bootstrap() {
  const app = await NestFactory.create(PointsServiceModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
