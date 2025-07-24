import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export interface IPoint {
  id?: Types.ObjectId;
  x: number;
  y: number;
}

@Schema()
export class Point extends Document {
  @Prop({ type: Types.ObjectId, auto: true })
  declare _id: Types.ObjectId;

  @Prop({ required: true, type: Number })
  x: number;

  @Prop({ required: true, type: Number })
  y: number;
}

export const PointSchema = SchemaFactory.createForClass(Point);

@Schema()
export class Points extends Document {
  @Prop({
    type: [
      {
        x: { type: Number, required: true },
        y: { type: Number, required: true }
      }
    ],
    required: true
  })
  pontos: { id: Types.ObjectId; x: number; y: number }[];
}

export const PointsSchema = SchemaFactory.createForClass(Points);