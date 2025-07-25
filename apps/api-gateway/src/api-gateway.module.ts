import { Module } from '@nestjs/common'
import { ApiGatewayController } from './api-gateway.controller'
import { ApiGatewayService } from './api-gateway.service'
import { microserviceProviders } from './microservices.providers'

@Module({
	imports: [],
	controllers: [ApiGatewayController],
	providers: [ApiGatewayService, ...microserviceProviders]
})
export class ApiGatewayModule {}
