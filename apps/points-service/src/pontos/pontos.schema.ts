import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Types } from 'mongoose'
import { AbstractDocument } from '@single-repo/src/core/AbstractDocument'

@Schema({ collection: 'pontos' })
export class PontosDocument extends AbstractDocument {
	@Prop({
		type: [
			{
				_id: { type: Types.ObjectId, auto: true },
				x: { type: Number, required: true },
				y: { type: Number, required: true }
			}
		],
		required: true
	})
	pontos: { _id: Types.ObjectId; x: number; y: number }[]
}

export const PontosSchema = SchemaFactory.createForClass(PontosDocument)
