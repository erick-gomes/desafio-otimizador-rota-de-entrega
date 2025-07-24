import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { PointsService } from './points.service';
import { CreatePontoDto } from './dto/create-ponto.dto';
import { PatchPontoDto } from './dto/patch-pontos.dto';

@Controller()
export class PointsMicroserviceController {
  constructor(private readonly pointsService: PointsService) {}

  @MessagePattern({ cmd: 'find_points_by_id' })
  async findById(@Payload() id: string) {
    return this.pointsService.findById(id);
  }

  @MessagePattern({ cmd: 'create_points' })
  async create(@Payload() createPointDtos: CreatePontoDto[]) {
    return this.pointsService.create(createPointDtos);
  }

  @MessagePattern({ cmd: 'update_points' })
  async update(@Payload() data: { id: string; points: PatchPontoDto[] }) {
    return this.pointsService.update(data.id, data.points);
  }

  @MessagePattern({ cmd: 'delete_points' })
  async delete(@Payload() id: string) {
    return this.pointsService.delete(id);
  }
}