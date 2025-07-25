import { Module } from '@nestjs/common'
import { RotaController } from './rotas.controller'
import { RotaService } from './rotas.service'
import { MongooseRotasRepository } from '@single-repo/src/repositories/mongoose/MongooseRotasRepository'
import { MongooseModule } from '@nestjs/mongoose'
import { RotaDocument, RotaSchema } from './rota.schema'
import { MongoosePontosRepository } from '@single-repo/src/repositories/mongoose/MongoosePontosRepository'
import { PontosDocument, PontosSchema } from '../pontos/pontos.schema'
import { TokenModule } from '../token/token.module'
import { NestjsIntegrationPontosRepository } from '@single-repo/src/repositories/IPontosRepository'
import { NestjsIntegrationRotasRepository } from '@single-repo/src/repositories/IRotasRepository'

@Module({
	controllers: [RotaController],
	providers: [
		RotaService,
		{
			provide: NestjsIntegrationRotasRepository,
			useClass: MongooseRotasRepository
		},
		{
			provide: NestjsIntegrationPontosRepository,
			useClass: MongoosePontosRepository
		}
	],
	imports: [
		MongooseModule.forFeature([
			{ name: RotaDocument.name, schema: RotaSchema }
		]),
		MongooseModule.forFeature([
			{ name: PontosDocument.name, schema: PontosSchema }
		]),
		TokenModule
	],
	exports: [NestjsIntegrationRotasRepository, NestjsIntegrationPontosRepository]
})
export class RotaModule {}
