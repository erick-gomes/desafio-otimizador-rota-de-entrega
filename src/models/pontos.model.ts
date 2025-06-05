import { Schema, model } from 'mongoose'

const PontoSchema = new Schema({
	x: {
		type: Number,
		required: true,
	},
	y: {
		type: Number,
		required: true,
	},
})

export const Pontos = model('Pontos', PontoSchema)
