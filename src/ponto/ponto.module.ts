import { Module } from '@nestjs/common'
import { PontoController } from './ponto.controller'
import { PontoService } from './ponto.service'
import { MongooseModule } from '@nestjs/mongoose'
import { Ponto, PontoSchema } from './ponto.entity'
import { MongoosePontosRepository } from 'src/repositories/mongoose/MongoosePontosRepository'
import { MongooseRotasRepository } from 'src/repositories/mongoose/MongooseRotasRepository'
import { Rota, RotaSchema } from 'src/rota/rota.entity'
import { PONTOS_REPOSITORY, ROTAS_REPOSITORY } from 'src/repositories/tokens'

@Module({
	imports: [
		MongooseModule.forFeature([
			{ name: Ponto.name, schema: PontoSchema },
			{ name: Rota.name, schema: RotaSchema }
		])
	],
	controllers: [PontoController],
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
