import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Document, Types } from 'mongoose'

@Schema()
export class Rota extends Document {
	@Prop({ required: true, ref: 'Ponto' })
	pontos: Array<Types.ObjectId>
}

export const RotaSchema = SchemaFactory.createForClass(Rota)
