import { useEffect, useState, ReactElement, FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from "react-toastify";

import { RootState } from "../../redux/root-reducer";
import { listar, salvar } from "../../redux/treino/slice";
import { listarSemPaginacao } from "../../redux/exercicio/slice";

import Treinos from "../../componentes/Treinos/treino";
import AppLayout from "../../componentes/Layout/AppLayout";
import Spinner from "../../componentes/ui/Spinner";
import { pageContainer, cardClass, cardTitleClass, labelClass, formGroup } from "../../componentes/ui/styles";
import { IValorTreino } from "../../interfaces/treino/valor-treino.interface";
import Button from "../../componentes/ui/Button";

import ModalToken from '../../componentes/Token';
import Paginacao from '../../componentes/Paginacao';

const Treino = (): ReactElement => {

    const dispatch = useDispatch();

    const { revalidarToken, loading, treinos } = useSelector((state: RootState) => state.treino); 
    const { exerciciosSemPaginacao } = useSelector((state: RootState) => state.exercicio);

    const { page } = useParams();

    const navigate = useNavigate();

    const [data,setData] = useState<string>('');
    const [diaSemana,setDiaSemana] = useState<string>('');
    const [treino,setTreino] = useState(false);
    const [valoresTreino,setValoresTreino] = useState<IValorTreino[]>([]);

    useEffect(() => {
        let dataAtual = new Date();

        setData(dataAtual.toLocaleDateString());
        formatarDiaSemana(dataAtual);

        dispatch(listarSemPaginacao());
    }, [dispatch]);

    useEffect(() => {
        dispatch(listar({
            'page': Math.max(0, Number(page) - 1)
        }));
    }, [page, dispatch]);

    const formatarDiaSemana = (dataFormatacao: Date): void => {
        switch(dataFormatacao.getDay()) {
            case 0:
                setDiaSemana('Domingo');
            break;

            case 1:
                setDiaSemana('Segunda-Feira');
            break;

            case 2:
                setDiaSemana('Terça-Feira');
            break;

            case 3:
                setDiaSemana('Quarta-Feira');
            break;

            case 4:
                setDiaSemana('Quinta-Feira');
            break;

            case 5:
                setDiaSemana('Sexta-Feira');
            break;

            case 6:
                setDiaSemana('Sabado');
            break;
        }
    }

    const registrarValoresTreino = (e: React.ChangeEvent<HTMLInputElement>): void => {
        let id = parseInt(e.target.value);
        let indice = valoresTreino.findIndex((i) => i.id === id);

        if(indice !== -1) {
            valoresTreino[indice].treino = e.target.checked ? 'S' : 'N';
        } else {
            let dados: IValorTreino = {
                'id': id,
                'treino': e.target.checked ? 'S' : 'N'
            };

            valoresTreino.push(dados);
        }

        setValoresTreino([...valoresTreino]);
    }

    const registrarTreino = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault();

        let treinoNaoFeito = 'N';

        exerciciosSemPaginacao.forEach((exercicio) => {
            let dados: { exercicioId: number, treino: string } = {
                'exercicioId': exercicio.id,
                'treino': treinoNaoFeito
            };
            let indice = valoresTreino.findIndex((i) => i.id === exercicio.id);

            if(indice !== -1) {
                dados.treino = valoresTreino[indice].treino;
            } else {
                dados.treino = treinoNaoFeito;
            }

            dispatch(salvar({
                dados
            }));
        });

        navigate('/', { replace: true });
    }

    const mostrarDivTreino = (): number | undefined => {
        if(typeof treinos.dados == 'object' && treinos.dados !== null) {
            let dataAtual = new Date();
            let dataLocal = dataAtual.toLocaleDateString('pt-BR').split('/');
            let dataDivTreino = `${dataLocal[2]}-${dataLocal[1].padStart(2, '0')}-${dataLocal[0].padStart(2, '0')}`;

            let result = treinos.dados.findIndex((e) => String(e.dataCadastro).substring(0, 10) === dataDivTreino);

            return result;
        }
    }

    return(
        <>
        {
            revalidarToken
            ?
                <ModalToken />
            :
                ''
        }  
            <AppLayout>
                <div>
                    <ToastContainer />
                </div>
                <div className={pageContainer}>
                    {
                        loading
                        ?
                            <Spinner />
                        :
                            <div className="flex flex-wrap">
                                <Treinos treinosDados={treinos} />
                            </div>
                    }
                    {
                        exerciciosSemPaginacao.length === 0
                        ?
                            <div className="mt-4 flex flex-wrap">
                                <div className="w-full">
                                    <span>Nenhum exercício encontrado </span>
                                </div>
                            </div>
                        :
                            <>
                                <form method='post' onSubmit={registrarTreino}>
                                    <div className="flex flex-wrap">
                                        {
                                            exerciciosSemPaginacao.map((e,i) => {     
                                                if(mostrarDivTreino() === -1) {                                                                                                                                       
                                                        return(                                                                                                       
                                                            <div className="mb-4 w-full sm:w-1/2 lg:w-1/4 sm:px-2" key={i}>
                                                                <div className={cardClass}>
                                                                    <h5 className={cardTitleClass}>{e.nome}</h5>
                                                                    <p className="mt-1 text-sm text-slate-600">{diaSemana} - {data}</p>
                                                                    <div className="mt-2 flex items-center gap-2">
                                                                        <input
                                                                            className="h-4 w-4 rounded border-slate-300 text-green-700 focus:ring-green-500"
                                                                            type="checkbox"
                                                                            value={e.id}
                                                                            onChange={registrarValoresTreino}
                                                                        />
                                                                        <label className={labelClass}>Feito</label>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )  
                                                    }                                          
                                                })
                                        }
                                    </div>
                                    {
                                        
                                        treinos.paginacao?.totalPages > 1
                                        ?
                                            <div className="mt-4 flex flex-wrap">
                                                <Paginacao dadosPaginacao={treinos.paginacao} url={treinos.url}/>
                                            </div>
                                        :
                                            ''
                                        
                                    }
                                    {
                                        mostrarDivTreino() === -1
                                        ?
                                            <div className={formGroup}>
                                                <Button type="submit" variant="primary" className="cursor-pointer">Cadastrar</Button>
                                            </div>
                                        :
                                            ''
                                    }
                                </form>
                            </>
                    }
                </div>
            </AppLayout>
        </>
    )
}

export default Treino;
