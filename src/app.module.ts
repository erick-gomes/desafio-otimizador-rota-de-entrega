import { Module } from '@nestjs/common'
import { PontoModule } from './ponto/ponto.module'
import { RotaModule } from './rotas/rota.module'
import { MongooseModule } from '@nestjs/mongoose'

@Module({
	imports: [
		MongooseModule.forRoot(
			'mongodb+srv://erickgomesdeveloper:RiLpnT5qgbTjqJj0@cluster0.5joisme.mongodb.net/desafio_otimizador_rotas?retryWrites=true&w=majority&appName=Cluster0',
		),
		PontoModule,
		RotaModule,
	],
})
export class AppModule {}
