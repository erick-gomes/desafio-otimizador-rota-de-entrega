import {
	Body,
	Controller,
	Delete,
	Get,
	Param,
	ParseArrayPipe,
	Patch,
	Post,
	UsePipes,
	ValidationPipe
} from '@nestjs/common'
import { PointsService } from './points.service'
import { CreatePontoDto } from './dto/create-ponto.dto'
import { LerPontosDto } from './dto/get-pontos.dto'
import { PatchPontoDto, PatchPontosParamsDto } from './dto/patch-pontos.dto'
import { ArrayMinSizePipe } from './pipes/array-min-size.pipe'

@Controller('points')
export class PointsController {
	constructor(private readonly pointsService: PointsService) {}

	@Get(':id')
	@UsePipes(new ValidationPipe())
	async findById(@Param() params: LerPontosDto) {
		const points = await this.pointsService.findById(params.id)
		return {
			points: {
				id: points._id,
				pontos: points.pontos
			}
		}
	}

	@Post()
	@UsePipes(
		new ArrayMinSizePipe(1),
		new ParseArrayPipe({
			whitelist: true,
			forbidNonWhitelisted: true,
			items: CreatePontoDto
		})
	)
	async create(@Body() createPointDtos: CreatePontoDto[]) {
		const points = await this.pointsService.create(createPointDtos)
		return {
			message: 'Pontos cadastrados com sucesso.',
			id: points._id,
			ids: points.pontos.map((point) => point.id)
		}
	}

	@Patch(':id')
	async update(
		@Param(new ValidationPipe()) params: PatchPontosParamsDto,
		@Body(
			new ArrayMinSizePipe(1),
			new ParseArrayPipe({
				whitelist: true,
				forbidNonWhitelisted: true,
				items: PatchPontoDto
			})
		)
		body: PatchPontoDto[]
	) {
		const { id } = params
		const points = await this.pointsService.update(id, body)
		return {
			id: points._id,
			pontos: points.pontos
		}
	}

	@Delete(':id')
	async delete(@Param('id') id: string) {
		await this.pointsService.delete(id)
		return {
			message: 'Pontos removidos com sucesso.'
		}
	}
}
