import {
	Body,
	Controller,
	Get,
	Param,
	ParseArrayPipe,
	Patch,
	Post,
	UseGuards,
	UsePipes,
	ValidationPipe
} from '@nestjs/common'
import { PontoService } from './pontos.service'
import { CreatePontoDto } from './dtos/create-ponto.dto'
import { ArrayMinSizePipe } from './pipes/array-min-size.pipe'
import { LerPontosDto } from './dtos/get-pontos.dto'
import { PatchPontoDto, PatchPontosParamsDto } from './dtos/patch-pontos.dto'
import { JwtAuthGuard } from '../token/jwt-auth.guard'
import { MessagePattern } from '@nestjs/microservices'

@Controller()
export class PontosController {
	constructor(private pontoService: PontoService) {}

	@UsePipes(new ValidationPipe())
	@MessagePattern('ler-pontos')
	async lerPontos(@Param() params: LerPontosDto) {
		const { id } = params
		const conjuntoDePontos = await this.pontoService.lerPontos({
			id
		})
		return {
			id: conjuntoDePontos.id,
			pontos: conjuntoDePontos.pontos.map((ponto) => ({
				id: ponto.id.toString(),
				x: ponto.x,
				y: ponto.y
			}))
		}
	}

	@UseGuards(JwtAuthGuard)
	@UsePipes(
		new ArrayMinSizePipe(1),
		new ParseArrayPipe({
			whitelist: true,
			forbidNonWhitelisted: true,
			items: CreatePontoDto
		})
	)
	@MessagePattern('salvar-pontos')
	async salvarPontos(@Body() body: CreatePontoDto[]) {
		const { id, ids } = await this.pontoService.salvarPontos({
			pontos: body
		})
		return {
			message: 'Pontos cadastrados com sucesso.',
			id,
			ids
		}
	}

	@UseGuards(JwtAuthGuard)
	@MessagePattern('atualizar-pontos')
	async atualizarPontos(
		@Param(new ValidationPipe()) params: PatchPontosParamsDto,
		@Body(
			new ArrayMinSizePipe(1),
			new ParseArrayPipe({
				whitelist: true,
				forbidNonWhitelisted: true
			})
		)
		body: PatchPontoDto[]
	) {
		const { id } = params
		const resultado = await this.pontoService.atualizarPontos({
			id,
			pontos: body
		})
		return {
			id: resultado.id,
			pontos: resultado.pontos.map((ponto) => ({
				id: ponto.id.toString(),
				x: ponto.x,
				y: ponto.y,
				...(resultado.message ? { message: resultado.message } : {})
			}))
		}
	}
}
