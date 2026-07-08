import { ReactElement, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import { RootState } from "../../redux/root-reducer";
import { salvar } from "../../redux/exercicio/slice";

import AppLayout from "../../componentes/Layout/AppLayout";
import ModalToken from '../../componentes/Token';
import Button from '../../componentes/ui/Button';
import Input from '../../componentes/ui/Input';
import { formGroup, labelClass, pageContainer, requiredClass } from '../../componentes/ui/styles';

const CadastroExecicio = (): ReactElement => {
    const dispatch = useDispatch();
    const { modalToken, loading } = useSelector((state: RootState) => state.historicoMedico);

    const navigate = useNavigate();

    const [nome,setNome] = useState<string>('');
    const [frequencia,setFrequencia] = useState<string>('');
    const [tempo,setTempo] = useState<string>('');

    useEffect(() => {
        if(sessionStorage.getItem('token') == null) {           
            navigate('/login');
        }
    });

    const salvarExercicio = (e: React.ChangeEvent<HTMLFormElement>): void => {
        e.preventDefault();

        let dataAtual = new Date();
       
        dispatch(salvar({
            'nome': nome,
            'frequencia': frequencia,
            'tempo': tempo,
            'dataCadastro': dataAtual.toISOString(),
            'dataAtualizar': null
        }));

        setNome('');
        setFrequencia('');
        setTempo('');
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
                <form onSubmit={salvarExercicio}>
                    <div className={formGroup}>
                        <label className={labelClass}>
                            Nome<span className={requiredClass}>*</span>
                        </label>
                        <Input 
                            type='text'
                            value={nome}                                 
                            onChange={(e) => setNome(e.target.value)} 
                            required 
                        />
                    </div>
                    <div className={formGroup}>
                        <label className={labelClass}>
                            Frequência<span className={requiredClass}>*</span>
                        </label>
                        <Input 
                            type='text'
                            value={frequencia}                                 
                            onChange={(e) => setFrequencia(e.target.value)} 
                            required 
                        />
                    </div>
                    <div className={formGroup}>
                        <label className={labelClass}>
                            Tempo<span className={requiredClass}>*</span>
                        </label>
                        <Input 
                            type='text'
                            value={tempo}                                 
                            onChange={(e) => setTempo(e.target.value)} 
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

export default CadastroExecicio;
