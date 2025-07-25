import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Types } from 'mongoose'
import { AbstractDocument } from '@single-repo/src/core/AbstractDocument'
import { PontosDocument } from '../pontos/pontos.schema'

@Schema({ timestamps: true, collection: 'rotas' })
export class RotaDocument extends AbstractDocument {
	@Prop({ required: true, ref: PontosDocument.name })
	pontosId: Types.ObjectId

	@Prop({ required: true })
	ordemRota: Array<Types.ObjectId>

	@Prop({ required: true })
	distanciaTotal: number

	@Prop()
	createdAt?: Date
}

export const RotaSchema = SchemaFactory.createForClass(RotaDocument)
