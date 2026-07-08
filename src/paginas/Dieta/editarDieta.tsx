import { ReactElement, useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from "react-toastify";

import { RootState } from "../../redux/root-reducer";
import { buscar } from '../../redux/dieta/slice';
import  { buscar as buscarAlimentoDieta } from '../../redux/alimentodieta/slice';
import { listarSemPaginacao } from '../../redux/alimento/slice';

import useDieta from '../../hooks/Dieta/dietaHook';

import AppLayout from "../../componentes/Layout/AppLayout";
import ModalToken from '../../componentes/Token';
import Button from '../../componentes/ui/Button';
import Input from '../../componentes/ui/Input';
import Spinner from '../../componentes/ui/Spinner';
import { cardClass, formGroup, labelClass, pageContainer, requiredClass } from '../../componentes/ui/styles';
import { IAlimentoId } from '../../interfaces/alimento/alimento-id.interface';
import { IAlimento } from '../../interfaces/alimento/alimento.interface';

const EditarDieta = (): ReactElement => {

    const dispatch = useDispatch();
    const { loading, dietas, revalidarToken } = useSelector((state: RootState) => state.dieta);
    const { alimentos } = useSelector((state: RootState) => state.alimento);
    const { aliementosDieta } = useSelector((state: RootState) => state.alimentodieta);
    const { id } = useParams();

    const [nome,setNome] = useState<string>('');
    const [isChecked,setIsChecked] = useState<boolean[]>([]);

    useEffect(() => { 
        const dietaAtual = dietas.dados?.[0];
                
        if (!loading && Number(dietaAtual?.id) !== Number(id)) {
            dispatch(buscar({ id }));
            dispatch(listarSemPaginacao());
            dispatch(buscarAlimentoDieta({ id }));
            return;
        }  
        
        // Quando os dados chegarem, popula os states
        if (dietas.dados && dietas.dados.length > 0
            &&  alimentos.dados && alimentos.dados.length > 0
            && aliementosDieta.dados && aliementosDieta.dados.length > 0
        ) {            
            const dietaData = dietas.dados[0];
            const dadosAlimentos = alimentos.dados;
            const dadosAlimentosDieta = aliementosDieta.dados;

            setNome(dietaData.nome); 
           // console.log('array',alimentos.dados);

            const checkedStates = Array(dadosAlimentos.length).fill(false);
            dadosAlimentosDieta.forEach((d) => {                  
                const index = dadosAlimentos.findIndex((a) => d.alimento.id === a.id);
                if (index !== -1) {
                    checkedStates[index] = true;
                }
            });

            setIsChecked(checkedStates);
        }
    },[id, alimentos.dados, dietas.dados, aliementosDieta.dados, dispatch]);

    const registrarAlimentos = (e: React.ChangeEvent<HTMLInputElement>): void => {}

    const registrarValoresTreino = (): void => {}

    const salvarDados = (): void => {}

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
                <form onSubmit={salvarDados}>                        
                    {
                        loading
                        ?
                            <Spinner />
                        :
                            alimentos.dados.length === 0 
                            ?
                                <div className="mt-4">
                                    <span>Nenhuma alimento encontrado </span>                                    
                                </div>
                            :
                                <>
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
                                        <label className={labelClass}>Alimentos</label>
                                    </div>
                                    <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                             {
                                                alimentos.dados.map((a,i) => {
                                                    return(                                                        
                                                        <div key={i} className={cardClass}>
                                                            <label className="flex cursor-pointer items-center gap-2">
                                                                <input 
                                                                    className="h-4 w-4 rounded border-slate-300 text-green-600 focus:ring-green-200"
                                                                    type='checkbox' 
                                                                    value={a.id} 
                                                                    id={String(a.id)}                                                                                        
                                                                    defaultChecked={isChecked[i]}
                                                                    onChange={(e) => registrarValoresTreino()}
                                                                /> 
                                                                <span className="text-sm text-slate-700">{a.nome} - {a.quantidade}</span>
                                                            </label>
                                                        </div>
                                                                                                        
                                                    )
                                                })
                                            }
                                    </div>
                                    <div className={formGroup}>
                                        <Button type="submit" variant="primary">Cadastrar</Button>
                                    </div>
                                </>
                    }
                </form>
             </div>
        </AppLayout>
    )
}

export default EditarDieta;
