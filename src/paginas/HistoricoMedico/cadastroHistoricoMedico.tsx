import { ReactElement, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";

import { RootState } from "../../redux/root-reducer";
import { salvar } from "../../redux/historicomedico/slice";

import AppLayout from "../../componentes/Layout/AppLayout";
import ModalToken from '../../componentes/Token';
import Button from '../../componentes/ui/Button';
import Input from '../../componentes/ui/Input';
import { formGroup, labelClass, pageContainer, requiredClass } from '../../componentes/ui/styles';

const CadastroHistoricoMedico = (): ReactElement => {

    const dispatch = useDispatch();
    const { modalToken, loading } = useSelector((state: RootState) => state.historicoMedico);


    const [descricao,setDescricao] = useState<string>('');
    const [remedio,setRemedio] = useState<string>('');

    const salvarHistoricoMedico = (e: React.ChangeEvent<HTMLFormElement>): void => {
        e.preventDefault();

        let dataAtual = new Date();

        dispatch(salvar({
            descricao: descricao,
            remedio: remedio,
            dataCadastro: dataAtual.toISOString(),
            dataAtualizacao: null
        }));

        setDescricao('');
        setRemedio('');
    }

    return(
        <AppLayout>
            {
                modalToken
                ?
                    <ModalToken />
                :
                    ''
            }
            <div className={pageContainer}>
                <ToastContainer />
                <form onSubmit={salvarHistoricoMedico}>
                    <div className={formGroup}>
                        <label className={labelClass}>
                            Descrição<span className={requiredClass}>*</span>
                        </label>
                        <Input 
                            type='text'
                            value={descricao}                                 
                            onChange={(e) => setDescricao(e.target.value)} 
                            required 
                        />
                    </div>
                    <div className={formGroup}>
                        <label className={labelClass}>
                            Remédio<span className={requiredClass}>*</span>
                        </label>
                        <Input 
                            type='text'
                            value={remedio}                                 
                            onChange={(e) => setRemedio(e.target.value)} 
                            required 
                        />
                    </div>
                    <div className={formGroup}>
                        <Button type="submit" variant="primary">Cadastrar</Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    )
}

export default CadastroHistoricoMedico;
