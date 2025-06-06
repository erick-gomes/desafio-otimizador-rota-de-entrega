import { Types, Schema, model } from 'mongoose'

export interface IRota {
	_id: Types.ObjectId
	pontos: Array<Types.ObjectId>
}

const RotaSchema = new Schema<IRota>({
	pontos: [
		{
			type: Types.ObjectId,
			ref: 'Pontos',
			required: true,
		},
	],
})

export const Rotas = model<IRota>('Rotas', RotaSchema)
