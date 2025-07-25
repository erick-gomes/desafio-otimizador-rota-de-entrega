import { NestFactory } from '@nestjs/core'
import { ApiGatewayModule } from './api-gateway.module'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'

async function bootstrap() {
	const app = await NestFactory.create(ApiGatewayModule)
	const config = new DocumentBuilder()
		.setTitle('API Gateway')
		.setDescription('API Gateway para microservices de pontos e rotas')
		.setVersion('1.0')
		.build()
	const document = SwaggerModule.createDocument(app, config)
	SwaggerModule.setup('docs', app, document)
	await app.listen(process.env.port ?? 3000)
}
bootstrap()
