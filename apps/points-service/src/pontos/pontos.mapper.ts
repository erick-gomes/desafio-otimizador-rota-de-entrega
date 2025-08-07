import { UniqueEntityID } from '@app/common/core/UniqueEntityId'
import { Ponto } from '@app/common/entities/ponto.entity'
import { Pontos } from '@app/common/entities/pontos.entity'
import { PontosDocument } from './pontos.schema'
import { Types } from 'mongoose'

export class PontosMapper {
	static toDomain(pontos: PontosDocument): Pontos {
		return Pontos.create(
			{
				pontos: pontos.pontos.map((ponto) =>
					Ponto.create(
						{ x: ponto.x, y: ponto.y },
						new UniqueEntityID(ponto._id.toString())
					)
				)
			},
			new UniqueEntityID(pontos._id.toString())
		)
	}

	static toPersistence(pontos: Pontos): PontosDocument {
		return {
			_id: new Types.ObjectId(pontos.id.toString()),
			pontos: pontos.pontos.map((ponto) => ({
				_id: new Types.ObjectId(ponto.id.toString()),
				x: ponto.x,
				y: ponto.y
			}))
		}
	}
}
