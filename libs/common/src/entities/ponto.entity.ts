import { Entity } from '@app/common/core/Entity'
import { UniqueEntityID } from '@app/common/core/UniqueEntityId'

export interface PontoProps {
	x: number
	y: number
}

export class Ponto extends Entity<PontoProps> {
	get x() {
		return this.props.x
	}

	get y() {
		return this.props.y
	}

	static create(props: PontoProps, id?: UniqueEntityID): Ponto {
		const ponto = new Ponto(props, id)

		return ponto
	}
}
