import { Schema, model } from 'mongoose'

export interface IRota {
	_id: Schema.Types.ObjectId
	pontos: Array<Schema.Types.ObjectId>
}

const RotaSchema = new Schema<IRota>({
	pontos: [
		{
			type: Schema.Types.ObjectId,
			ref: 'Pontos',
			required: true,
		},
	],
})

export const Rotas = model<IRota>('Rotas', RotaSchema)
