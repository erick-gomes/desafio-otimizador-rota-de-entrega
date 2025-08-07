import { Module } from '@nestjs/common'
import { RouteOptimizationServiceController } from './route-optimization-service.controller'
import { RouteOptimizationServiceService } from './route-optimization-service.service'
import { NestjsIntegrationRotasRepository } from './repositories/IRotasRepository'
import { MongooseRotasRepository } from './repositories/mongoose/MongooseRotasRepository'
import { RotaDocument, RotaSchema } from './rota.schema'
import { MongooseModule } from '@nestjs/mongoose'
import { ClientsModule, Transport } from '@nestjs/microservices'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { SERVICE_POINTS_SERVICE } from './microservice.provider'

@Module({
	controllers: [RouteOptimizationServiceController],
	providers: [
		RouteOptimizationServiceService,
		{
			provide: NestjsIntegrationRotasRepository,
			useClass: MongooseRotasRepository
		}
	],
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: 'apps/route-optimization-service/.env'
		}),
		ClientsModule.registerAsync([
			{
				name: SERVICE_POINTS_SERVICE,
				useFactory: (configService: ConfigService) => ({
					transport: Transport.TCP,
					options: {
						host: configService.get('TCP_POINTS_HOST'),
						port: configService.get('TCP_POINTS_PORT')
					}
				}),
				inject: [ConfigService]
			}
		]),
		MongooseModule.forRootAsync({
			useFactory: (configService: ConfigService) => ({
				uri: configService.get('DATABASE_URL')
			}),
			inject: [ConfigService]
		}),
		MongooseModule.forFeature([{ name: RotaDocument.name, schema: RotaSchema }])
	],
	exports: [NestjsIntegrationRotasRepository]
})
export class RouteOptimizationServiceModule {}
