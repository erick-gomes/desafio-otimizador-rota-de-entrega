/*
export interface IRota {
    _id?: Types.ObjectId
    pontosId: Types.ObjectId
    ordemRota: Array<Types.ObjectId>
    distanciaTotal: number
    createdAt?: Date
}
*/

import { Entity } from 'src/core/Entity'
import { UniqueEntityID } from 'src/core/UniqueEntityId'

export interface RotaProps {
	pontosId: string
	ordemRota: string[]
	distanciaTotal: number
	createdAt?: Date
}

export class Rota extends Entity<RotaProps> {
	get pontosId() {
		return this.props.pontosId
	}

	get ordemRota() {
		return this.props.ordemRota
	}

	get distanciaTotal() {
		return this.props.distanciaTotal
	}

	get createdAt() {
		return this.props.createdAt
	}

	static create(props: RotaProps, id?: UniqueEntityID): Rota {
		const rota = new Rota(props, id)

		return rota
	}
}
