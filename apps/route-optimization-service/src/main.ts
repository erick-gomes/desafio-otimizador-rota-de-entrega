import { NestFactory } from '@nestjs/core'
import { RouteOptimizationServiceModule } from './route-optimization-service.module'
import { MicroserviceOptions, Transport } from '@nestjs/microservices'

async function bootstrap() {
	const app = await NestFactory.createMicroservice<MicroserviceOptions>(
		RouteOptimizationServiceModule,
		{
			transport: Transport.TCP,
			options: { host: 'localhost', port: 4002 }
		}
	)
	await app.listen()
}
bootstrap()
