import { ReactElement, useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import { RootState } from "../../redux/root-reducer";
import { salvar, buscar } from "../../redux/peso/slice";

import usePeso from "../../hooks/Peso/pesoHook";

import AppLayout from "../../componentes/Layout/AppLayout";
import ModalToken from '../../componentes/Token';
import Button from '../../componentes/ui/Button';
import Input from '../../componentes/ui/Input';
import { formGroup, labelClass, pageContainer, requiredClass } from '../../componentes/ui/styles';

const EditarPeso = (): ReactElement => {

    const dispatch = useDispatch();
    const { loading, pesos, revalidarToken } = useSelector((state: RootState) => state.peso);

    const [pesoValor,setPesoValor] = useState<number>(0.00);
    const [imc,setImc] = useState<number>(0.00);
    const [dataCadastro,setDataCadastro] = useState('');
    const [dataAtualizacao,setDataAtualizacao] = useState<string>("");
    const { id } = useParams();

    const { formatarPeso } = usePeso();

    useEffect(() => {    
        if (id && (!pesos.dados || pesos.dados.length === 0)) {
            dispatch(buscar({ id }));
            return;
        }

        // Quando os dados chegarem, popula os states
        if (pesos.dados && pesos.dados.length > 0) {
            const pesoData = pesos.dados[0];

            setPesoValor(pesoData.valor);
            setImc(pesoData.imc);
            setDataCadastro(
                new Date(pesoData.dataCadastro)
                    .toISOString()
                    .split('T')[0]
            );
        }
    }, [id, pesos.dados, dispatch])

    const mascaraPeso = (peso: string): void => {  

       const formatador = new Intl.NumberFormat('pt-BR', {
            style: 'unit',
            unit: 'kilogram',
            maximumFractionDigits: 2,
        });
    }

    const calcularImc = (peso: string): void => {
        let pesoAux = parseFloat(peso);
        let imcValor =  pesoAux / (1.70 * 1.70);       

        setImc(parseFloat(imcValor.toFixed(2)));
    }

    const salvarPeso = (e: React.ChangeEvent<HTMLFormElement>): void => {
        e.preventDefault();

        let dataBanco = dataCadastro.split('/');
        let dataAtual = new Date();

        let dataCadastroBanco = new Date(dataBanco[2]+'-'+dataBanco[1]+'-'
                                    +dataBanco[0]
                                    +`T${dataAtual.toLocaleTimeString()}`);

        let dados = {
            'valor': pesoValor,
            'imc': imc,
            'dataCadastro': dataCadastroBanco.toISOString(),
            'dataAtualizacao': dataAtualizacao,            
        }
        
        dispatch(salvar({
            dados
        }));
        
        setPesoValor(0.00);
        setImc(0.00);
        setDataCadastro('');
        //inputRef.current.setInputValue(); 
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
                            onBlur={(e) => calcularImc(e.target.value)}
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
                    <div className={formGroup}>
                        <Button type="submit" variant="primary">Cadastrar</Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    )
}

export default EditarPeso;
