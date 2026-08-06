import { IAlimento } from "./alimento.interface"

export interface IAlimentoState {
    alimentos: {
        dados: IAlimento [],
        paginacao: any,
        url: string
    },
    modalToken: boolean,
    revalidarToken: boolean,
    loading: boolean,
    sucesso: boolean
}
