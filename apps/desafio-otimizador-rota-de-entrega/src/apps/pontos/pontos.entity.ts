import { Entity } from '@single-repo/src/core/Entity'
import { Ponto } from './ponto.entity'
import { UniqueEntityID } from '@single-repo/src/core/UniqueEntityId'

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
