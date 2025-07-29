import { Module } from '@nestjs/common'
import { ApiGatewayController } from './api-gateway.controller'
import { ClientProxyFactory, Transport } from '@nestjs/microservices'
import {
	POINTS_SERVICE,
	ROUTE_OPTIMIZATION_SERVICE
} from './microservices.constants'

@Module({
	imports: [],
	controllers: [ApiGatewayController],
	providers: [
		{
			provide: POINTS_SERVICE,
			useFactory: () =>
				ClientProxyFactory.create({
					transport: Transport.TCP,
					options: { host: 'localhost', port: 4001 }
				})
		},
		{
			provide: ROUTE_OPTIMIZATION_SERVICE,
			useFactory: () =>
				ClientProxyFactory.create({
					transport: Transport.TCP,
					options: { host: 'localhost', port: 4002 }
				})
		}
	]
})
export class ApiGatewayModule {}
