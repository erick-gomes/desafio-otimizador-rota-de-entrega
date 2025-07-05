import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Document, Types } from 'mongoose'

export interface IPontos {
	_id?: Types.ObjectId
	pontos: { id: Types.ObjectId; x: number; y: number }[]
}
@Schema()
export class Pontos extends Document {
	@Prop({
		type: [
			{
				x: { type: Number, required: true },
				y: { type: Number, required: true }
			}
		],
		required: true
	})
	pontos: { _id: Types.ObjectId; x: number; y: number }[]
}

export const PontosSchema = SchemaFactory.createForClass(Pontos)
