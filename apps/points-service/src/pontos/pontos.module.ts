import { Module } from '@nestjs/common'
import { PontosController } from './pontos.controller'
import { PontoService } from './pontos.service'
import { MongooseModule } from '@nestjs/mongoose'
import { PontosDocument, PontosSchema } from './pontos.schema'
import { MongoosePontosRepository } from '../repositories/mongoose/MongoosePontosRepository'
import { NestjsIntegrationPontosRepository } from '../repositories/IPontosRepository'

@Module({
	imports: [
		MongooseModule.forFeature([
			{ name: PontosDocument.name, schema: PontosSchema }
		])
	],
	controllers: [PontosController],
	providers: [
		PontoService,
		{
			provide: NestjsIntegrationPontosRepository,
			useClass: MongoosePontosRepository
		}
	],
	exports: [NestjsIntegrationPontosRepository]
})
export class PontoModule {}
