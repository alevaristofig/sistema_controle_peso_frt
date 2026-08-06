import { ReactElement, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router';
import { ToastContainer } from "react-toastify";

import { RootState } from "../../redux/root-reducer";
import { store } from "../../redux/store";
import { atualizar, buscar } from '../../redux/alimento/slice';
import useAlimento from '../../hooks/Alimento/alimentoHook';

import AppLayout from '../../componentes/Layout/AppLayout';
import ModalToken from '../../componentes/Token';
import Button from '../../componentes/ui/Button';
import Input from '../../componentes/ui/Input';
import { formGroup, labelClass, pageContainer, requiredClass } from '../../componentes/ui/styles';


const EditarAlimento = (): ReactElement => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, alimentos, revalidarToken } = useSelector((state: RootState) => state.alimento);

    const [nome,setNome] = useState<string>('');
    const [quantidade,setQuantidade] = useState<number>();
    const [caloria,setCaloria] = useState<number | string>();

    const { formatarCaloria } = useAlimento();
    const { id } = useParams();

    const mascaraCaloria = (calorias: string): void => {
        setCaloria(formatarCaloria(calorias));
    }

    useEffect(() => { 
        const alimentoAtual = alimentos.dados?.[0];
        
        if (!loading && Number(alimentoAtual?.id) !== Number(id)) {
            dispatch(buscar({ id }));
            return;
        }  
        
        // Quando os dados chegarem, popula os states
        if (alimentos.dados && alimentos.dados.length > 0) {
            const alimentoData = alimentos.dados[0];

            setNome(alimentoData.nome);
            setQuantidade(parseInt(alimentoData.quantidade));
            setCaloria(alimentoData.calorias);
        }
    },[id, alimentos.dados, dispatch]);

    const editarAlimento = (e: React.FormEvent<HTMLFormElement>): void => {
        e.preventDefault();
        
        dispatch(atualizar({
            'id': id,
            'nome': nome,
            'quantidade': quantidade,
            'calorias': caloria  
        }));

        setTimeout(() => {
            navigate('/alimento/1', { replace: true });
        }, 6000);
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
                <form onSubmit={editarAlimento}>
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
                            Quantidade<span className={requiredClass}>*</span>
                        </label>
                        <Input 
                            type='text'
                            value={quantidade}                                 
                            onChange={(e) => setQuantidade(parseInt(e.target.value))} 
                            required 
                        /> 
                    </div>
                    <div className={formGroup}>
                        <label className={labelClass}>
                            Calorias<span className={requiredClass}>*</span>
                        </label>
                        <Input 
                            type='text'
                            value={caloria}                                 
                            onChange={(e) => mascaraCaloria(e.target.value)} 
                            required 
                        /> 
                    </div>
                    <div className={formGroup}>
                        <Button type="submit" variant="primary" className="cursor-pointer" disabled={loading}>
                            Editar
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    )
}

export default EditarAlimento;
