import { ReactElement, useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer, toast } from "react-toastify";

import { RootState } from "../../redux/root-reducer";
import { listarSemPaginacao } from "../../redux/alimento/slice";
import { salvarDietaAlimento } from "../../redux/dieta/slice";

import useDieta from "../../hooks/Dieta/dietaHook";

import AppLayout from "../../componentes/Layout/AppLayout";
import Paginacao from '../../componentes/Paginacao';
import ModalToken from '../../componentes/Token';
import Button from '../../componentes/ui/Button';
import Input from '../../componentes/ui/Input';
import Spinner from '../../componentes/ui/Spinner';
import { cardClass, formGroup, labelClass, pageContainer, requiredClass } from '../../componentes/ui/styles';
import { IAlimentoId } from "../../interfaces/alimento/alimento-id.interface";

const CadastroDieta = (): ReactElement => {

    const dispatch = useDispatch();
    const { modalToken, alimentos, loading } = useSelector((state: RootState) => state.alimento);

    const { salvar } = useDieta();

    const navigate = useNavigate();

    const [dadosPessoa] = useState(JSON.parse(sessionStorage.getItem('dadosPessoa')!));
    const [nome,setNome] = useState<string>('');
    const [alimentosDieta,setAlimentosDieta] = useState<IAlimentoId[]>([]);

    useEffect(() => {

        if(sessionStorage.getItem('token') == null) {           
            navigate('/login');
        }

        dispatch(listarSemPaginacao());

    },[]);

    const registrarAlimentos = (e: React.ChangeEvent<HTMLInputElement>): void => {
        let idAlimento = parseInt(e.target.value);

        if(e.target.checked) { 
            let dados = {
                'idAlimento': idAlimento,
            };

            alimentosDieta.push(dados);           
        } else {
            let indice = alimentosDieta.findIndex((a) => a.idAlimento === idAlimento);
            alimentosDieta.splice(indice,1);
        }
        
         setAlimentosDieta(alimentosDieta);
    }

    const salvarDados = async  (e: React.ChangeEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        
        let dataAtual = new Date();
              
        
        if(alimentosDieta.length > 0) { 
            let dados = {
                'nome': nome,
                'dataCadastro': dataAtual.toISOString(),
                'dataAtualizacao': null,
                'pessoa': {
                    'id': dadosPessoa.id
                }
            };

            const resultDieta = 1;//await salvar(dados);

            if(typeof resultDieta !== 'string') { 
                console.log(alimentosDieta)
               /* alimentosDieta.forEach((element,i) => {
                    dispatch(salvarDietaAlimento({
                        'dietaId': resultDieta,
                        'alimentoId': element.idAlimento,
                        'dataCadastro': dataAtual.toISOString(),
                        'dataAtualizacao': null
                    }));  
                });*/
                
                toast.success("Dieta cadastrada com Sucesso!");
             } else {
                toast.error(resultDieta);
             }                  
        } else {
            toast.error("É necessário selecionar algum Alimento!");   
        }  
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
                                                                onChange={registrarAlimentos}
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

export default CadastroDieta;
