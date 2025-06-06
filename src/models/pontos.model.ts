import { type Types, Schema, model } from 'mongoose'

export interface IPonto {
	_id: Types.ObjectId
	x: number
	y: number
}

const PontoSchema = new Schema<IPonto>({
	x: {
		type: Number,
		required: true,
	},
	y: {
		type: Number,
		required: true,
	},
})

export const Pontos = model<IPonto>('Pontos', PontoSchema)
