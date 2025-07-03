import { Module } from '@nestjs/common'
import { PontosController } from './pontos.controller'
import { PontoService } from './pontos.service'
import { MongooseModule } from '@nestjs/mongoose'
import { Pontos, PontosSchema } from './pontos.entity'
import { MongoosePontosRepository } from 'src/repositories/mongoose/MongoosePontosRepository'
import { MongooseRotasRepository } from 'src/repositories/mongoose/MongooseRotasRepository'
import { Rota, RotaSchema } from 'src/app/rotas/rotas.entity'
import { PONTOS_REPOSITORY, ROTAS_REPOSITORY } from 'src/repositories/tokens'
import { TokenModule } from '../token/token.module'

@Module({
	imports: [
		MongooseModule.forFeature([
			{ name: Pontos.name, schema: PontosSchema },
			{ name: Rota.name, schema: RotaSchema }
		]),
		TokenModule
	],
	controllers: [PontosController],
	providers: [
		PontoService,
		{
			provide: PONTOS_REPOSITORY,
			useClass: MongoosePontosRepository
		},
		{
			provide: ROTAS_REPOSITORY,
			useClass: MongooseRotasRepository
		}
	],
	exports: [PONTOS_REPOSITORY, ROTAS_REPOSITORY]
})
export class PontoModule {}
