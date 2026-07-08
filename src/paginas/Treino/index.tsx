import { useEffect, useState, ReactElement, FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from "react-toastify";

import { RootState } from "../../redux/root-reducer";
import { listar } from "../../redux/treino/slice";
import { listarSemPaginacao } from "../../redux/exercicio/slice";

import Treinos from "../../componentes/Treinos/treino";
import AppLayout from "../../componentes/Layout/AppLayout";
import Spinner from "../../componentes/ui/Spinner";
import { pageContainer, cardClass, cardTitleClass, labelClass } from "../../componentes/ui/styles";
import { ITreinoComponente } from "../../interfaces/treino/treino-componente.interface";

const Treino = (): ReactElement => {

    const dispatch = useDispatch();

    const { loading, treinos } = useSelector((state: RootState) => state.treino); 
    const { exerciciosSemPaginacao } = useSelector((state: RootState) => state.exercicio);

    const { page } = useParams();

    const navigate = useNavigate();

    const [data,setData] = useState<string>('');
    const [diaSemana,setDiaSemana] = useState<string>('');

    useEffect(() => {
        if(sessionStorage.getItem('token') == null) {           
            navigate('/login');
        }
    
        let dataAtual = new Date();

        setData(dataAtual.toLocaleDateString());

        dispatch(listar({
            'page': page
        }));

        dispatch(listarSemPaginacao());

        formatarDiaSemana(dataAtual);
    },[]);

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

    const registrarValoresTreino = (e: React.ChangeEvent<HTMLFormElement>) => {
       // e.preventDefault();
    }

    const registrarTreino = () => {

    }

    const mostrarDivTreino = () => {
        if(typeof treinos.dados == 'object') {

            let dataAtual = new Date();            
            let dataDivTreino = dataAtual.toISOString().split('T')[0];            

            let result = treinos.dados.findIndex((e) => new Date(e.data).toISOString().substring(0,10) === dataDivTreino);

            return result;
        }
    }

    return(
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
                                                                        onChange={(e) => registrarValoresTreino}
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
                            </form>
                        </>
                }
            </div>
        </AppLayout>
    )
}

export default Treino;
