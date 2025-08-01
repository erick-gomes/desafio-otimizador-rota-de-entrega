import { Types } from 'mongoose'
import { UniqueEntityID } from '@app/common/core/UniqueEntityId'
import { Rota } from '@app/common/entities/rota.entity'
import { RotaDocument } from './rota.schema'

export class RotaMapper {
	static toDomain(rota: RotaDocument): Rota {
		return Rota.create(
			{
				pontosId: rota.pontosId.toString(),
				ordemRota: rota.ordemRota.map((id) => id.toString()),
				distanciaTotal: rota.distanciaTotal,
				createdAt: rota.createdAt ? new Date(rota.createdAt) : undefined
			},
			new UniqueEntityID(rota._id.toString())
		)
	}

	static toPersistence(rota: Rota): RotaDocument {
		return {
			_id: new Types.ObjectId(rota.id.toString()),
			pontosId: new Types.ObjectId(rota.pontosId),
			ordemRota: rota.ordemRota.map((id) => new Types.ObjectId(id)),
			distanciaTotal: rota.distanciaTotal,
			createdAt: rota.createdAt
		}
	}
}
