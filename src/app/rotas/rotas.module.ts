import { Module } from '@nestjs/common'
import { RotaController } from './rotas.controller'
import { RotaService } from './rotas.service'
import { PONTOS_REPOSITORY, ROTAS_REPOSITORY } from 'src/repositories/tokens'
import { MongooseRotasRepository } from 'src/repositories/mongoose/MongooseRotasRepository'
import { MongooseModule } from '@nestjs/mongoose'
import { Rota, RotaSchema } from './rotas.entity'
import { MongoosePontosRepository } from 'src/repositories/mongoose/MongoosePontosRepository'
import { Pontos, PontosSchema } from '../pontos/pontos.entity'
import { TokenModule } from '../token/token.module'

@Module({
	controllers: [RotaController],
	providers: [
		RotaService,
		{ provide: ROTAS_REPOSITORY, useClass: MongooseRotasRepository },
		{ provide: PONTOS_REPOSITORY, useClass: MongoosePontosRepository }
	],
	imports: [
		MongooseModule.forFeature([{ name: Rota.name, schema: RotaSchema }]),
		MongooseModule.forFeature([{ name: Pontos.name, schema: PontosSchema }]),
		TokenModule
	],
	exports: [ROTAS_REPOSITORY, PONTOS_REPOSITORY]
})
export class RotaModule {}
