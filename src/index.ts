import { SalvarPontosDeEntregaUseCase } from "./useCases/SalvarPontosDeEntregaUseCase"
import { LerPontosDeEntregaUseCase } from "./useCases/LerPontosDeEntregaUseCase"

const salvarPontosDeEntregaUseCase = new SalvarPontosDeEntregaUseCase()
salvarPontosDeEntregaUseCase.execute().then(async (responseSalvarPontosUseCase) => {
    console.log(responseSalvarPontosUseCase.status, responseSalvarPontosUseCase.message)
    if (responseSalvarPontosUseCase.status === 201) {
        const lerPontosDeEntregaUseCase = new LerPontosDeEntregaUseCase()
        const { status, message, pontosDeEntrega } = await lerPontosDeEntregaUseCase.execute()
        console.log(status, message)
        console.log(pontosDeEntrega)
    }
})
