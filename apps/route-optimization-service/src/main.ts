import { NestFactory } from '@nestjs/core'
import { RouteOptimizationServiceModule } from './route-optimization-service.module'
import { MicroserviceOptions, Transport } from '@nestjs/microservices'

async function bootstrap() {
	const app = await NestFactory.createMicroservice<MicroserviceOptions>(
		RouteOptimizationServiceModule,
		{
			transport: Transport.TCP,
			options: { host: '0.0.0.0', port: 3002 }
		}
	)
	await app.listen()
}
void bootstrap()
