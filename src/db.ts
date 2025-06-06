import { connect } from 'mongoose'

export const connectDB = async () => {
	try {
		await connect(
			'mongodb+srv://erickgomesdeveloper:RiLpnT5qgbTjqJj0@cluster0.5joisme.mongodb.net/desafio_otimizador_rotas?retryWrites=true&w=majority&appName=Cluster0',
		)
		console.log('MongoDB conectado')
	} catch (error) {
		console.error('Erro de conexão com o MongoDB:', error)
	}
}
