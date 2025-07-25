import { NestFactory } from '@nestjs/core'
import { PointsServiceModule } from './points-service.module'
import { MicroserviceOptions, Transport } from '@nestjs/microservices'

async function bootstrap() {
	const app = await NestFactory.createMicroservice<MicroserviceOptions>(
		PointsServiceModule,
		{
			transport: Transport.TCP,
			options: { host: 'localhost', port: 4001 }
		}
	)
	await app.listen()
}
bootstrap()
