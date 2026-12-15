import { ReactElement, useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from "react-toastify";

import { RootState } from "../../redux/root-reducer";
import { listar, apagar } from "../../redux/dieta/slice";

import AppLayout from '../../componentes/Layout/AppLayout';
import Paginacao from '../../componentes/Paginacao';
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
import { IDietaResponse } from "../../interfaces/dieta/dieta-response.interface";

const Dieta = (): ReactElement => {

    const { page } = useParams();
   
    const dispatch = useDispatch();

    const { loading, dietas } = useSelector((state: RootState) => state.dieta);    

    useEffect(() => {
        dispatch(listar({
            'page': Math.max(0, Number(page) - 1)
        }));
    }, [page, dispatch]);

    const formatarData = (dataFormatada: Date): string => {
        let data = new Date(dataFormatada);

        return data.toLocaleDateString('pt-BR');
    }

    const apagarDieta = (id: number): void => {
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
                    <Link to="/cadastrodieta" className={btnSuccess}>Nova Dieta</Link>
                </div>
                {
                    loading
                    ?
                        <Spinner />
                    :
                        dietas.dados.length == 0
                        ?
                            <div className="mt-4">
                                <span>Nenhuma alimento encontrado </span>                                    
                            </div>
                        :
                            <div className="mt-4">
                                <div className={tableWrapper}>
                                    <table className={tableClass}>
                                        <thead>
                                            <tr>
                                                <th className={tableHeadClass} scope="col">#</th>                                     
                                                <th className={tableHeadClass} scope="col">Nome</th>
                                                <th className={tableHeadClass} scope="col">Data Cadastro</th>
                                                <th className={tableHeadClass} scope="col">Data Atualização</th>
                                                <th className={tableHeadClass} scope="col">Ações</th> 
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                dietas.dados?.map((d,i) => {
                                                    return(
                                                        <tr key={i}>  
                                                            <td className={tableCellClass}>{d.id}</td>                                                              
                                                            <td className={tableCellClass}>{d.nome}</td>
                                                            <td className={tableCellClass}>{formatarData(d.dataCadastro)}</td>
                                                            <td className={tableCellClass}>{formatarData(d.dataAtualizacao)}</td>
                                                            <td className={tableCellClass}>
                                                                <div className={actionGroup}>
                                                                    <Link to={`/editardieta/${d.id}`} className={btnInfo}>Editar</Link>                                                                        
                                                                    <button type='button' 
                                                                        className={btnDanger} 
                                                                        onClick={() => apagarDieta(d.id)}>Apagar</button>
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
                                    dietas.paginacao.totalPages > 1
                                    ?
                                        <div className="mt-4">
                                            <Paginacao dadosPaginacao={dietas.paginacao} url={dietas.url}/>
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

export default Dieta;
