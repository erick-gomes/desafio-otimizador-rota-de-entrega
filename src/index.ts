import { SalvarPontosDeEntregaUseCase } from "./useCases/SalvarPontosDeEntregaUseCase"

const salvarPontosDeEntregaUseCase = new SalvarPontosDeEntregaUseCase()
salvarPontosDeEntregaUseCase.execute().then((response) => {
    console.log(response.status, response.message)
})
