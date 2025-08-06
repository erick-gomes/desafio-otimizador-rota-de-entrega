import { Module } from '@nestjs/common'
import { TokenModule } from './token/token.module'
import { ApiGatewayController } from './api-gateway.controller'
import { HealthController } from './health.controller'
import { ClientProxyFactory, Transport } from '@nestjs/microservices'
import {
	POINTS_SERVICE,
	ROUTE_OPTIMIZATION_SERVICE
} from './microservices.constants'
import { ThrottlerModule, ThrottlerGuard, seconds } from '@nestjs/throttler'
import { APP_GUARD } from '@nestjs/core'
import { ConfigModule, ConfigService } from '@nestjs/config'

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: 'apps/api-gateway/.env'
		}),
		ThrottlerModule.forRoot({
			throttlers: [
				{
					ttl: seconds(60),
					limit: 100
				}
			]
		}),
		TokenModule
	],
	controllers: [ApiGatewayController, HealthController],
	providers: [
		{
			provide: APP_GUARD,
			useClass: ThrottlerGuard
		},
		{
			provide: POINTS_SERVICE,
			useFactory: (config: ConfigService) =>
				ClientProxyFactory.create({
					transport: Transport.TCP,
					options: {
						host: config.get<string>('POINTS_SERVICE_HOST'),
						port: config.get<number>('POINTS_SERVICE_PORT')
					}
				}),
			inject: [ConfigService]
		},
		{
			provide: ROUTE_OPTIMIZATION_SERVICE,
			useFactory: (config: ConfigService) =>
				ClientProxyFactory.create({
					transport: Transport.TCP,
					options: {
						host: config.get<string>('ROUTE_OPTIMIZATION_SERVICE_HOST'),
						port: config.get<number>('ROUTE_OPTIMIZATION_SERVICE_PORT')
					}
				}),
			inject: [ConfigService]
		}
	]
})
export class ApiGatewayModule {}
