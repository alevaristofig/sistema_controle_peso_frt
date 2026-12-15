import { ReactElement, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from "react-toastify";

import { RootState } from "../../redux/root-reducer";
import { listar, buscarPrimeiroPeso, buscarUltimoPeso, apagar } from "../../redux/peso/slice";

import AppLayout from '../../componentes/Layout/AppLayout';
import Paginacao from '../../componentes/Paginacao';
import ModalToken from '../../componentes/Token';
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
    textDanger,
    textSuccess,
} from '../../componentes/ui/styles';

const Peso = (): ReactElement => {

    const dispatch = useDispatch();

    const { pesos, primeiroPeso, ultimoPeso, revalidarToken } = useSelector((state: RootState) => state.peso); 

    const { page } = useParams();

    useEffect(() => {
        dispatch(listar({
            'page': Math.max(0, Number(page) - 1)
        }));
    }, [page, dispatch]);

    useEffect(() => {
        dispatch(buscarPrimeiroPeso());
        dispatch(buscarUltimoPeso());
    }, [dispatch]);

    const formatarData = (dataFormatada: Date): string => {
        let data = new Date(dataFormatada);

        return data.toLocaleDateString('pt-BR');
    }

    const apagarPeso = (id: number): void => {
        dispatch(apagar({
            "id": id,
            "page": Math.max(0, Number(page) - 1)
        }));
    }

    return(
        <>
            {
                revalidarToken &&  <ModalToken />
                
            }
            <AppLayout>
                <div>
                    <ToastContainer />
                </div>                 
                <div className={pageContainer}>
                    <div>
                        <Link to="/cadastropeso" className={btnSuccess}>Novo Peso</Link>
                    </div>
                    {
                        pesos.dados.length === 0 
                        ?
                            <div className="mt-4">
                                <span>Nenhum peso encontrado</span>                                    
                            </div>
                        :
                            <div className="mt-4">
                                <div className={tableWrapper}>
                                    <table className={tableClass}>
                                        <thead>
                                            <tr>                                                
                                                <th className={tableHeadClass}>Peso</th>
                                                <th className={tableHeadClass}>Imc</th>
                                                <th className={tableHeadClass}>Data</th>
                                                <th className={tableHeadClass}>Diferença Peso</th>
                                                <th className={tableHeadClass}>Ações</th>                                                        
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                pesos.dados.map((m,i) => {
                                                    return(
                                                        <tr key={i}>                                                            
                                                            <td className={tableCellClass}>{m.valor}</td>
                                                            <td className={tableCellClass}>{m.imc}</td>
                                                            <td className={tableCellClass}>{formatarData(m.dataCadastro)}</td>
                                                            <td className={tableCellClass}>
                                                                {
                                                                    i === 0
                                                                    ?
                                                                        0
                                                                    :
                                                                        (pesos.dados[i].valor - pesos.dados[i-1].valor) > 0
                                                                        ?
                                                                            <span className={textDanger}>
                                                                                {(pesos.dados[i].valor - pesos.dados[i-1].valor).toFixed(2)}
                                                                            </span>
                                                                        :
                                                                            <span className={textSuccess}>
                                                                                {(pesos.dados[i].valor - pesos.dados[i-1].valor).toFixed(2)}
                                                                            </span>
                                                                }
                                                            </td>
                                                            <td className={tableCellClass}>
                                                                <div className={actionGroup}>
                                                                    <Link to={`/editarpeso/${m.id}`} className={btnInfo}>Editar</Link>
                                                                    <button type='button' 
                                                                        className={`${btnDanger} cursor-pointer`}
                                                                        onClick={() => apagarPeso(m.id)}
                                                                    >
                                                                        Apagar
                                                                    </button>
                                                                </div>                                                                        
                                                            </td>
                                                        </tr>
                                                    )
                                                })
                                            }
                                            <tr>
                                                <td className={tableCellClass}>Total Imc</td>
                                                <td className={tableCellClass}>
                                                    <span>
                                                        {
                                                            primeiroPeso && ultimoPeso
                                                            ?
                                                                `${primeiroPeso.imc} - ${ultimoPeso.imc}`
                                                            :
                                                                ''
                                                        } =
                                                    </span>
                                                    {
                                                        ultimoPeso!.imc - primeiroPeso!.imc < 0
                                                        ?
                                                            <span className={`${textSuccess} ml-1`}>                                                                        
                                                                {(ultimoPeso!.imc - primeiroPeso!.imc).toFixed(2)}
                                                            </span>
                                                        :
                                                            <span className={`${textDanger} ml-1`}>
                                                                {(ultimoPeso!.imc - primeiroPeso!.imc).toFixed(2)}
                                                            </span>
                                                    }
                                                </td>
                                                <td className={tableCellClass}>Total Peso Perdido</td>
                                                <td className={tableCellClass} colSpan={3}>
                                                    <span>{primeiroPeso!.valor} - {ultimoPeso!.valor} = </span>
                                                    {
                                                        primeiroPeso!.valor - ultimoPeso!.valor > 0
                                                        ?
                                                            <span className={`${textSuccess} ml-2`}>
                                                                {(primeiroPeso!.valor - ultimoPeso!.valor).toFixed(2)}
                                                            </span>
                                                        :
                                                            <span className={`${textDanger} ml-2`}>
                                                                {(primeiroPeso!.valor - ultimoPeso!.valor).toFixed(2)}
                                                            </span>
                                                                
                                                    }
                                                </td>

                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                {
                                    pesos.paginacao.totalPages > 1
                                    ?
                                        <div className="mt-4">
                                            <Paginacao dadosPaginacao={pesos.paginacao} url={pesos.url}/>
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

export default Peso;
