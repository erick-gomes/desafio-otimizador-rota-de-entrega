import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Types } from 'mongoose'
import { AbstractDocument } from '@app/common/core/AbstractDocument'

@Schema({ timestamps: true, collection: 'rotas' })
export class RotaDocument extends AbstractDocument {
	@Prop({ required: true })
	pontosId: Types.ObjectId

	@Prop({ required: true })
	ordemRota: Array<Types.ObjectId>

	@Prop({ required: true })
	distanciaTotal: number

	@Prop()
	createdAt?: Date
}

export const RotaSchema = SchemaFactory.createForClass(RotaDocument)
