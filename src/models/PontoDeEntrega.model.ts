import { Schema, model } from 'mongoose'

const PontoDeEntregaSchema = new Schema({
	x: {
		type: Number,
		required: true,
	},
	y: {
		type: Number,
		required: true,
	},
})

export const PontoDeEntrega = model('PontoDeEntrega', PontoDeEntregaSchema)
