import { ReactElement, useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import { InputMask } from "@react-input/mask";
import { TextField } from '@mui/material';


import { RootState } from "../../redux/root-reducer";
import { salvar } from "../../redux/peso/slice";

import usePeso from "../../hooks/Peso/pesoHook";

import AppLayout from "../../componentes/Layout/AppLayout";
import ModalToken from '../../componentes/Token';
import Button from '../../componentes/ui/Button';
import Input from '../../componentes/ui/Input';
import { formGroup, labelClass, pageContainer, requiredClass } from '../../componentes/ui/styles';

const CadastroPeso = (): ReactElement => {

    const dispatch = useDispatch();

    const [pesoValor,setPesoValor] = useState<number>(0.00);
    const [imc,setImc] = useState<number>(0.00);
    const [dataCadastro,setDataCadastro] = useState('');
    const [dataAtualizacao,setDataAtualizacao] = useState<string>("");

    const { formatarPeso } = usePeso();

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
            <div className={pageContainer}>
                <ToastContainer />
                <form onSubmit={salvarPeso}>
                    <div className={formGroup}>
                        <label className={labelClass}>
                            Peso<span className={requiredClass}>*</span>
                        </label>
                        <Input 
                            type='text'                                                                                                                                                                                           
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

export default CadastroPeso;
