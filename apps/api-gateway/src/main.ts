import { NestFactory } from '@nestjs/core'
import { ApiGatewayModule } from './api-gateway.module'
import { ValidationPipe } from '@nestjs/common'
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger'

async function bootstrap() {
	try {
		const app = await NestFactory.create(ApiGatewayModule)

		app.enableCors({
			origin: '*',
			methods: 'GET,POST,PATCH,DELETE',
			allowedHeaders: 'Content-Type, Authorization'
		})

		app.useGlobalPipes(
			new ValidationPipe({
				whitelist: true,
				forbidNonWhitelisted: true,
				transform: true
			})
		)

		const config = new DocumentBuilder()
			.setTitle('API Gateway')
			.setDescription('API Gateway para microservices de pontos e rotas')
			.setVersion('1.0')
			.build()
		const document = SwaggerModule.createDocument(app, config)
		SwaggerModule.setup('docs', app, document)
		await app.listen(process.env.port ?? 3000)

		await app.listen(process.env.PORT || 3000)
	} catch (err) {
		console.error('Erro ao iniciar o app:', err)
		process.exit(1)
	}
}

void bootstrap()
