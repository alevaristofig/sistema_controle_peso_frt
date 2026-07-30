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

    const [pesoValor,setPesoValor] = useState('');
    const [imc,setImc] = useState<number>(0.00);
    const [dataCadastro,setDataCadastro] = useState('');
    const [dataAtualizacao,setDataAtualizacao] = useState<string>("");

    const { formatarPeso, formatarPesoInput } = usePeso();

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

        const dados = {
            'valor': formatarPeso(pesoValor),
            'imc': imc,
            'dataCadastro': montarDataCadastro(dataCadastro),
            'dataAtualizacao': dataAtualizacao,            
        };
        
        dispatch(salvar({
            dados
        }));
        
        setPesoValor('');
        setImc(0.00);
        setDataCadastro('');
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
