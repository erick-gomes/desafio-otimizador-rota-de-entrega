import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Document, Types } from 'mongoose'

export interface IRota {
	_id?: Types.ObjectId
	pontosId: Types.ObjectId
	pontos: Array<Types.ObjectId>
}
@Schema()
export class Rota extends Document {
	@Prop({ required: true, ref: 'Pontos' })
	pontosId: Types.ObjectId

	@Prop({ required: true })
	pontos: Array<Types.ObjectId>
}

export const RotaSchema = SchemaFactory.createForClass(Rota)
