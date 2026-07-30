import { ReactElement, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import { RootState } from "../../redux/root-reducer";
import { atualizar, buscar } from "../../redux/peso/slice";

import usePeso from "../../hooks/Peso/pesoHook";

import AppLayout from "../../componentes/Layout/AppLayout";
import ModalToken from '../../componentes/Token';
import Button from '../../componentes/ui/Button';
import Input from '../../componentes/ui/Input';
import { actionGroup, btnInfo, formGroup, labelClass, pageContainer, requiredClass } from '../../componentes/ui/styles';

const EditarPeso = (): ReactElement => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { loading, pesos, revalidarToken, sucesso } = useSelector((state: RootState) => state.peso);

    const [pesoValor,setPesoValor] = useState('');
    const [imc,setImc] = useState<number>(0.00);
    const [dataCadastro,setDataCadastro] = useState('');
    const { id } = useParams();
    const paginaAtual = searchParams.get('page') || '1';

    const { formatarPeso, formatarPesoInput } = usePeso();

    useEffect(() => {    
        if (id && (!pesos.dados || pesos.dados.length === 0)) {
            dispatch(buscar({ id }));
            return;
        }

        if (pesos.dados && pesos.dados.length > 0) {
            const pesoData = pesos.dados[0];

            setPesoValor(Number(pesoData.valor).toFixed(2));
            setImc(pesoData.imc);
            setDataCadastro(
                new Date(pesoData.dataCadastro)
                    .toISOString()
                    .split('T')[0]
            );
        }
    }, [id, pesos.dados, dispatch])

    useEffect(() => {
        if (sucesso) {
            navigate('/peso/1', { replace: true });
        }
    }, [sucesso, navigate]);

    const mascaraPeso = (peso: string): void => {
        setPesoValor(formatarPesoInput(peso));
    }

    const calcularImc = (): void => {
        const pesoNumerico = formatarPeso(pesoValor);
        const imcValor = pesoNumerico / (1.70 * 1.70);
        setImc(parseFloat(imcValor.toFixed(2)));
    }

    const montarDataCadastro = (data: string): string => {
        const agora = new Date();
        const [ano, mes, dia] = data.split('-').map(Number);
        const dataCompleta = new Date(
            ano,
            mes - 1,
            dia,
            agora.getHours(),
            agora.getMinutes(),
            agora.getSeconds()
        );

        return dataCompleta.toISOString();
    };

    const salvarPeso = (e: React.ChangeEvent<HTMLFormElement>): void => {
        e.preventDefault();        

        dispatch(atualizar({
            id,
            valor: formatarPeso(pesoValor),
            imc,
            dataCadastro: montarDataCadastro(dataCadastro)
        }));
    }

    return(
        <AppLayout>
            {
                revalidarToken
                ?
                    <ModalToken />
                :
                    ''
            }
            <div className={pageContainer}>
                <ToastContainer />
                <form onSubmit={salvarPeso}>
                    <div className={formGroup}>
                        <label className={labelClass}>
                            Peso<span className={requiredClass}>*</span>
                        </label>
                        <Input 
                            type='text'   
                            value={pesoValor}                                                                                                                                                                                        
                            onChange={(e) => mascaraPeso(e.target.value)} 
                            onBlur={calcularImc}
                            inputMode="decimal"
                            required
                        />    
                    </div>
                    <div className={formGroup}>
                        <label className={labelClass}>
                            Imc<span className={requiredClass}>*</span>
                        </label>
                        <Input 
                            type="text"
                            value={imc}                                    
                            required />                                
                    </div>
                    <div className={formGroup}>
                        <label className={labelClass}>
                            Data<span className={requiredClass}>*</span>
                        </label>
                        <Input 
                            type="date"
                            value={dataCadastro}
                            onChange={ e => setDataCadastro(e.target.value)}/>                            
                    </div>
                    <div className={`mt-4 ${actionGroup}`}>
                        <Button type="submit" variant="primary" className="cursor-pointer" disabled={loading}>
                            Editar
                        </Button>
                        <Link to={`/peso/${paginaAtual}`} className={btnInfo}>
                            Voltar
                        </Link>
                    </div>
                </form>
            </div>
        </AppLayout>
    )
}

export default EditarPeso;
