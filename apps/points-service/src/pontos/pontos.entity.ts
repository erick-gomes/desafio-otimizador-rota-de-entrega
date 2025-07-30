import { Entity } from '@app/common/core/Entity'
import { UniqueEntityID } from '@app/common/core/UniqueEntityId'
import { Ponto } from './ponto.entity'

export interface PontosProps {
	pontos: Ponto[]
}

export class Pontos extends Entity<PontosProps> {
	get pontos() {
		return this.props.pontos
	}

	static create(props: PontosProps, id?: UniqueEntityID): Pontos {
		const pontos = new Pontos(props, id)

		return pontos
	}
}
