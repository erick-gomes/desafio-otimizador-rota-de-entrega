import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Document, Types } from 'mongoose'

export interface IRota {
	_id?: Types.ObjectId
	pontosId: Types.ObjectId
	ordemRota: Array<Types.ObjectId>
	distanciaTotal: number
}
@Schema()
export class Rota extends Document {
	@Prop({ required: true, ref: 'Pontos' })
	pontosId: Types.ObjectId

	@Prop({ required: true })
	ordemRota: Array<Types.ObjectId>

	@Prop({ required: true })
	distanciaTotal: number
}

export const RotaSchema = SchemaFactory.createForClass(Rota)
