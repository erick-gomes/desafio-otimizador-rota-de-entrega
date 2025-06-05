import { Schema, model } from 'mongoose'
import { Pontos } from './pontos.model'

const RotaSchema = new Schema({
	pontos: [
		{
			type: Schema.Types.ObjectId,
			ref: 'Pontos',
			required: true,
		},
	],
})

export const Rotas = model('Rotas', RotaSchema)
