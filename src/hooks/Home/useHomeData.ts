import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';

import { RootState } from '../../redux/root-reducer';
import { buscarPrimeiroPeso, buscarUltimoPeso } from '../../redux/peso/slice';
import usePessoa from '../Pessoa/pessoaHook';
import useTreino from '../Treino/treinoHook';
import { authService } from '../../service/auth';
import { IPessoa } from '../../interfaces/pessoa/pessoa.interface';
import { IPeso } from '../../interfaces/peso/peso.interface';
import { ITreino } from '../../interfaces/treino/treino.interface';
import { TREINO_FEITO, TREINO_NAO_FEITO } from '../../constants/home.constants';

export interface UseHomeDataReturn {
    dadosPessoa: IPessoa | null;
    nome: string;
    altura?: number;
    endereco: string;
    buscarError: boolean;
    primeiroPeso: IPeso | null;
    ultimoPeso: IPeso | null;
    treinosFeitos: ITreino[];
    treinosNaoFeitos: ITreino[];
    isLoading: boolean;
}

const useHomeData = (): UseHomeDataReturn => {
    const dispatch = useDispatch();

    const { primeiroPeso, ultimoPeso } = useSelector((state: RootState) => state.peso);
    const { buscar } = usePessoa();
    const { listarQuantidadeTreinos } = useTreino();

    const [dadosPessoa] = useState<IPessoa | null>(authService.getUser());
    const [buscarError, setBuscarErro] = useState<boolean>(false);
    const [nome, setNome] = useState<string>('');
    const [altura, setAltura] = useState<number>();
    const [endereco, setEndereco] = useState<string>('');
    const [treinosFeitos, setTreinosFeitos] = useState<ITreino[]>([]);
    const [treinosNaoFeitos, setTreinosNaoFeitos] = useState<ITreino[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        const buscarDados = async (): Promise<void> => {
            try {
                const dados = await buscar();
                setNome(dados.nome);
                setAltura(dados.altura);
                setEndereco(dados.endereco);
            } catch (error: unknown) {
                const message = error instanceof Error ? error.message : 'Erro ao carregar dados';
                toast.error(message);
                setBuscarErro(true);
            }
        };

        const buscarQuantidadeTreinoFeito = async (): Promise<void> => {
            const dados = await listarQuantidadeTreinos(TREINO_FEITO);
            if (dados) {
                setTreinosFeitos([dados]);
            }
        };

        const buscarQuantidadeTreinoNaoFeito = async (): Promise<void> => {
            const dados = await listarQuantidadeTreinos(TREINO_NAO_FEITO);
            if (dados) {
                setTreinosNaoFeitos([dados]);
            }
        };

        const carregarDados = async (): Promise<void> => {
            setIsLoading(true);
            await Promise.all([
                buscarDados(),
                buscarQuantidadeTreinoFeito(),
                buscarQuantidadeTreinoNaoFeito(),
            ]);
            dispatch(buscarPrimeiroPeso());
            dispatch(buscarUltimoPeso());
            setIsLoading(false);
        };

        carregarDados();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return {
        dadosPessoa,
        nome,
        altura,
        endereco,
        buscarError,
        primeiroPeso,
        ultimoPeso,
        treinosFeitos,
        treinosNaoFeitos,
        isLoading,
    };
};

export default useHomeData;
