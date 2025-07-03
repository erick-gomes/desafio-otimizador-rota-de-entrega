import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Document, Types } from 'mongoose'

export interface IRota {
	_id?: Types.ObjectId
	pontosId: Types.ObjectId
	ordemRota: Array<Types.ObjectId>
	distanciaTotal: number
	createdAt?: Date
}
@Schema({ timestamps: true })
export class Rota extends Document {
	@Prop({ required: true, ref: 'Pontos' })
	pontosId: Types.ObjectId

	@Prop({ required: true })
	ordemRota: Array<Types.ObjectId>

	@Prop({ required: true })
	distanciaTotal: number

	@Prop()
	createdAt?: Date
}

export const RotaSchema = SchemaFactory.createForClass(Rota)

export interface HistoricoRotaResponse {
	id: string
	pontosId: string
	ordemRota: string[]
	distanciaTotal: number
	createdAt?: string
}
