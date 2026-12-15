import { ReactElement, useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from "react-toastify";

import { RootState } from "../../redux/root-reducer";
import { listar, apagar } from "../../redux/historicomedico/slice";

import AppLayout from '../../componentes/Layout/AppLayout';
import Paginacao from '../../componentes/Paginacao';
import ModalToken from "../../componentes/Token";
import Spinner from '../../componentes/ui/Spinner';
import {
    pageContainer,
    btnSuccess,
    btnInfo,
    btnDanger,
    tableWrapper,
    tableClass,
    tableHeadClass,
    tableCellClass,
    actionGroup,
} from '../../componentes/ui/styles';

const HistoricoMedico = (): ReactElement => {

    const { page } = useParams();
   
    const dispatch = useDispatch();    

    const { loading, historicosMedicos, modalToken } = useSelector((state: RootState) => state.historicoMedico); 

    useEffect(() => {
        dispatch(listar({
            'page': Math.max(0, Number(page) - 1)
        }));
    }, [page, dispatch]);

    const formatarData = (dataFormatada: Date): string => {
        let data = new Date(dataFormatada);

        return data.toLocaleDateString('pt-BR');
    }

    const apagarHistoricoMedico = (id: number): void => {
        dispatch(apagar({
            "id": id,
            "page": Math.max(0, Number(page) - 1)
        }));
    }

    return(
        <>
            {
                modalToken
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
                    <div>
                        <Link to="/cadastrohistoricomedico" className={btnSuccess}>Novo Histórico Médico</Link>
                    </div>
                    {
                        loading
                        ?
                            <Spinner />
                        :
                            historicosMedicos.dados.length == 0
                            ?
                                <div className="mt-4">
                                    <span>Nenhuma histórico médico encontrado </span>                                    
                                </div>
                            :
                                <div className="mt-4">
                                    <div className={tableWrapper}>
                                        <table className={tableClass}>
                                            <thead>
                                                <tr>
                                                    <th className={tableHeadClass}>#</th>
                                                    <th className={tableHeadClass}>Descrição</th>
                                                    <th className={tableHeadClass}>Remedio</th>
                                                    <th className={tableHeadClass}>Data Cadastro</th>
                                                    <th className={tableHeadClass}>Data Atualização</th>
                                                    <th className={tableHeadClass}>#</th>                                                        
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                     historicosMedicos.dados?.map((h,i) => {
                                                        return (
                                                            <tr key={i}>
                                                                <td className={tableCellClass}>{h.id}</td>
                                                                <td className={tableCellClass}>{h.descricao}</td>
                                                                <td className={tableCellClass}>{h.remedio}</td>
                                                                <td className={tableCellClass}>{formatarData(h.dataCadastro)}</td>
                                                                <td className={tableCellClass}>{formatarData(h.dataAtualizacao)}</td>
                                                                <td className={tableCellClass}>
                                                                    <div className={actionGroup}>
                                                                        <Link to={`/editarhistoricomedico/${h.id}`} className={btnInfo}>Editar</Link>                                                                        
                                                                        <button type='button' 
                                                                                    className={`${btnDanger} cursor-pointer`}
                                                                                    onClick={() => apagarHistoricoMedico(h.id)}>Apagar</button>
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
                                         historicosMedicos?.paginacao.totalPages > 1
                                        ?
                                            <div className="mt-4">
                                                <Paginacao dadosPaginacao={historicosMedicos.paginacao} url={historicosMedicos.url}/>
                                            </div>
                                        :
                                            ''
                                    }
                                </div>
                    }
                </div>
            </AppLayout>
        </>
    )
}

export default HistoricoMedico;
