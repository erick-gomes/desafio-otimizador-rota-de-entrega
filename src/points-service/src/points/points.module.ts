import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PointsService } from './points.service';
import { PointsController } from './points.controller';
import { PointsMicroserviceController } from './points.microservice.controller';
import { Points, PointsSchema } from './schemas/point.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Points.name, schema: PointsSchema },
    ]),
  ],
  controllers: [PointsController, PointsMicroserviceController],
  providers: [PointsService],
  exports: [PointsService],
})
export class PointsModule {}