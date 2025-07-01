import { Module } from '@nestjs/common'
import { RotaController } from './rotas.controller'
import { RotaService } from './rotas.service'
import { ROTAS_REPOSITORY } from 'src/repositories/tokens'
import { MongooseRotasRepository } from 'src/repositories/mongoose/MongooseRotasRepository'
import { MongooseModule } from '@nestjs/mongoose'
import { Rota, RotaSchema } from './rotas.entity'

@Module({
	controllers: [RotaController],
	providers: [
		RotaService,
		{ provide: ROTAS_REPOSITORY, useClass: MongooseRotasRepository }
	],
	imports: [
		MongooseModule.forFeature([{ name: Rota.name, schema: RotaSchema }])
	],
	exports: [ROTAS_REPOSITORY]
})
export class RotaModule {}
