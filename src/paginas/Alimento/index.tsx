import { useEffect, useState, ReactElement } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from "react-toastify";

import { RootState } from "../../redux/root-reducer";
import { listar, apagar } from "../../redux/alimento/slice";

import AppLayout from '../../componentes/Layout/AppLayout';
import Paginacao from '../../componentes/Paginacao';
import ModalToken from '../../componentes/Token';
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

const Alimento = (): ReactElement => {

    const dispatch = useDispatch();

    const { revalidarToken, loading, alimentos } = useSelector((state: RootState) => state.alimento); 

    const { page } = useParams();

    useEffect(() => {
        dispatch(listar({
             'page': Math.max(0, Number(page) - 1)
        }));
    }, [page, dispatch]);

    const formatarData = (dataFormatada: Date): string => {
        let data = new Date(dataFormatada);

        return data.toLocaleDateString('pt-BR');
    }

    const apagarAlimento = (id: number): void => {
        dispatch(apagar({
            "id": id,
            "page": Math.max(0, Number(page) - 1)
        }));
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
                    <div>
                        <Link to="/cadastroalimento" className={btnSuccess}>Novo Alimento</Link>
                    </div>
                    {
                        loading && alimentos.dados.length === 0
                        ?
                            <Spinner />
                        :
                            alimentos.dados.length == 0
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
                                                    <th className={tableHeadClass}>#</th>
                                                    <th className={tableHeadClass}>Nome</th>
                                                    <th className={tableHeadClass}>Quantidade</th>
                                                    <th className={tableHeadClass}>Calorias</th>
                                                    <th className={tableHeadClass}>Data Cadastro</th>
                                                    <th className={tableHeadClass}>Data Atualização</th>
                                                    <th className={tableHeadClass}>#</th>                                                        
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                     alimentos.dados?.map((a,i) => {
                                                        return(
                                                            <tr key={i}>
                                                                <td className={tableCellClass}>{a.id}</td>
                                                                <td className={tableCellClass}>{a.nome}</td>
                                                                <td className={tableCellClass}>{a.quantidade}</td>
                                                                <td className={tableCellClass}>{a.calorias}</td>
                                                                <td className={tableCellClass}>{formatarData(a.dataCadastro)}</td>
                                                                <td className={tableCellClass}>{formatarData(a.dataAtualizacao)}</td>
                                                                <td className={tableCellClass}>
                                                                    <div className={actionGroup}>
                                                                        <Link to={`/editaralimento/${a.id}`} className={btnInfo}>Editar</Link>                                                                        
                                                                        <button type='button' 
                                                                                className={`${btnDanger} cursor-pointer`}
                                                                                onClick={() => apagarAlimento(a.id)}>Apagar</button>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        )
                                                     })
                                                }
                                            </tbody>
                                            {
                                                alimentos.paginacao?.totalPages > 1
                                                ?
                                                    <div className="mt-4">
                                                        <Paginacao dadosPaginacao={alimentos.paginacao} url={alimentos.url}/>
                                                    </div>
                                                :
                                                    ''
                                            }
                                        </table>
                                    </div>
                                </div>
                    }
                </div>
            </AppLayout>
        </>
    )
}

export default Alimento;
