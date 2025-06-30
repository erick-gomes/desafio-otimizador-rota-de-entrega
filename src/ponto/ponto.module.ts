import { Module } from '@nestjs/common'
import { PontoController } from './ponto.controller'
import { PontoService } from './ponto.service'
import { MongooseModule } from '@nestjs/mongoose'
import { Ponto, PontoSchema } from './ponto.entity'

@Module({
	imports: [
		MongooseModule.forFeature([{ name: Ponto.name, schema: PontoSchema }]),
	],
	controllers: [PontoController],
	providers: [PontoService],
})
export class PontoModule {}
