import { Module } from '@nestjs/common'
import { PontosController } from './pontos.controller'
import { PontoService } from './pontos.service'
import { MongooseModule } from '@nestjs/mongoose'
import { PontosDocument, PontosSchema } from './pontos.schema'
import { MongoosePontosRepository } from 'src/repositories/mongoose/MongoosePontosRepository'
import { MongooseRotasRepository } from 'src/repositories/mongoose/MongooseRotasRepository'
import { Rota, RotaSchema } from 'src/app/rotas/rotas.entity'
import { TokenModule } from '../token/token.module'
import { NestjsIntegrationPontosRepository } from 'src/repositories/IPontosRepository'
import { NestjsIntegrationRotasRepository } from 'src/repositories/IRotasRepository'

@Module({
	imports: [
		MongooseModule.forFeature([
			{ name: PontosDocument.name, schema: PontosSchema },
			{ name: Rota.name, schema: RotaSchema }
		]),
		TokenModule
	],
	controllers: [PontosController],
	providers: [
		PontoService,
		{
			provide: NestjsIntegrationPontosRepository,
			useClass: MongoosePontosRepository
		},
		{
			provide: NestjsIntegrationRotasRepository,
			useClass: MongooseRotasRepository
		}
	],
	exports: [NestjsIntegrationPontosRepository, NestjsIntegrationRotasRepository]
})
export class PontoModule {}
