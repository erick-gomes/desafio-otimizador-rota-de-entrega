import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Document } from 'mongoose'

@Schema()
export class Ponto extends Document {
	@Prop({ required: true })
	x: number

	@Prop({ required: true })
	y: number
}

export const PontoSchema = SchemaFactory.createForClass(Ponto)
