import { ReactElement, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from "react-toastify";

import { RootState } from "../../redux/root-reducer";
import { listar, apagar } from "../../redux/exercicio/slice";

import AppLayout from '../../componentes/Layout/AppLayout';
import Titulo from "../../componentes/Titulo";
import Paginacao from '../../componentes/Paginacao';
import {
    pageContainer,
    btnInfo,
    btnDanger,
    tableWrapper,
    tableClass,
    tableHeadClass,
    tableCellClass,
    actionGroup,
    btnSuccess,
} from '../../componentes/ui/styles';

const Exercicio = (): ReactElement => {

    const dispatch = useDispatch();

    const { loading, exercicios } = useSelector((state: RootState) => state.exercicio); 

    const { page } = useParams();

    useEffect(() => {
        dispatch(listar({
            'page': Math.max(0, Number(page) - 1)
        }));
    }, [page, dispatch]);

    const formatarData = (dataFormatada: Date): string => {
        let d = new Date(dataFormatada);

        return d.toLocaleDateString('pt-BR')
    }

    const removerExercicio = (id: number): void => {
        dispatch(apagar({
            "id": id,
            "page": Math.max(0, Number(page) - 1)
        }));
    }

    return(
        <AppLayout>
            <div>
                <ToastContainer />
            </div> 
            <div className={pageContainer}>
                 <div>
                    <Link to="/cadastroexercicio" className={btnSuccess}>Novo Exercício</Link>
                </div>
                {
                    !exercicios.dados || exercicios.dados.length === 0 
                    ?
                        <div className="mt-4">
                            <span>Nenhum exercício encontrado</span>                                    
                        </div>
                    :
                        <div className="mt-4">
                            <div className={tableWrapper}>
                                <table className={tableClass}>
                                    <thead>
                                        <tr>
                                            <th className={tableHeadClass}>#</th>
                                            <th className={tableHeadClass}>Nome</th>
                                            <th className={tableHeadClass}>Frequência</th>
                                            <th className={tableHeadClass}>Tempo</th>
                                            <th className={tableHeadClass}>Data Cadastro</th>
                                            <th className={tableHeadClass}>Data Atualização</th>
                                            <th className={tableHeadClass}>#</th>                                                        
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            exercicios.dados.map((m,i) => {
                                                return(
                                                    <tr key={i}>
                                                        <td className={tableCellClass}>{m.id}</td>
                                                        <td className={tableCellClass}>{m.nome}</td>
                                                        <td className={tableCellClass}>{m.frequencia}</td>
                                                        <td className={tableCellClass}>{m.tempo}</td>
                                                        <td className={tableCellClass}>{formatarData(m.dataCadastro)}</td>
                                                        <td className={tableCellClass}>{formatarData(m.dataAtualizacao)}</td>
                                                        <td className={tableCellClass}>
                                                            <div className={actionGroup}>
                                                                <Link to={`/editarexercicio/${m.id}`} className={btnInfo}>Editar</Link>                                                                        
                                                                <button type='button' 
                                                                        className={`${btnDanger} cursor-pointer`} 
                                                                        onClick={() => removerExercicio(m.id)}>Apagar</button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                )
                                            })
                                        }
                                    </tbody>
                                </table>
                            </div>
                            {
                                exercicios.paginacao?.totalPages > 1
                                ?
                                    <div className="mt-4">
                                        <Paginacao dadosPaginacao={exercicios.paginacao} url={exercicios.url}/>
                                    </div>
                                :
                                    ''
                            }
                        </div>
                }
            </div>
        </AppLayout>
    )
}

export default Exercicio;
