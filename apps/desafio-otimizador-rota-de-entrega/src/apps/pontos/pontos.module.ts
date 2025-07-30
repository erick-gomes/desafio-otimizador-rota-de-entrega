import { Module } from '@nestjs/common'
import { PontosController } from './pontos.controller'
import { PontoService } from './pontos.service'
import { MongooseModule } from '@nestjs/mongoose'
import { PontosDocument, PontosSchema } from './pontos.schema'
import { MongoosePontosRepository } from '@single-repo/src/repositories/mongoose/MongoosePontosRepository'
import { MongooseRotasRepository } from '@single-repo/src/repositories/mongoose/MongooseRotasRepository'
import {
	RotaDocument,
	RotaSchema
} from '@single-repo/src/apps/rotas/rota.schema'
import { TokenModule } from '../token/token.module'
import { NestjsIntegrationPontosRepository } from '@single-repo/src/repositories/IPontosRepository'
import { NestjsIntegrationRotasRepository } from '@single-repo/src/repositories/IRotasRepository'

@Module({
	imports: [
		MongooseModule.forFeature([
			{ name: PontosDocument.name, schema: PontosSchema },
			{ name: RotaDocument.name, schema: RotaSchema }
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
