import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Points } from './schemas/point.schema';
import { CreatePontoDto } from './dto/create-ponto.dto';
import { PatchPontoDto } from './dto/patch-pontos.dto';

@Injectable()
export class PointsService {
  constructor(
    @InjectModel(Points.name) private pointsModel: Model<Points>,
  ) {}

  async findById(id: string): Promise<Points> {
    const points = await this.pointsModel.findById(id).exec();
    if (!points) {
      throw new NotFoundException('Pontos de entrega não encontrados');
    }
    return points;
  }

  async create(points: CreatePontoDto[]): Promise<Points> {
    const createdPoints = new this.pointsModel({
      pontos: points.map(point => ({
        id: new Types.ObjectId(),
        x: point.x,
        y: point.y,
      })),
    });
    return createdPoints.save();
  }

  async update(id: string, points: PatchPontoDto[]): Promise<Points> {
    const updatedPoints = await this.pointsModel.findByIdAndUpdate(
      id,
      {
        pontos: points.map(point => ({
          id: new Types.ObjectId(point.id),
          x: point.x,
          y: point.y,
        })),
      },
      { new: true },
    ).exec();

    if (!updatedPoints) {
      throw new NotFoundException('Pontos de entrega não encontrados');
    }

    return updatedPoints;
  }

  async delete(id: string): Promise<void> {
    const result = await this.pointsModel.deleteOne({ _id: id }).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException('Pontos de entrega não encontrados');
    }
  }
}