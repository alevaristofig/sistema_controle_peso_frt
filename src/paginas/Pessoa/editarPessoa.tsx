import { FormEvent, ReactElement, useEffect, useState } from "react";
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from "react-toastify";

import { atualizar } from "../../redux/pessoa/slice";

import usePessoa from "../../hooks/Pessoa/pessoaHook";

import AppLayout from "../../componentes/Layout/AppLayout";
import Button from '../../componentes/ui/Button';
import Input from '../../componentes/ui/Input';
import { formGroup, labelClass, pageContainer, requiredClass } from '../../componentes/ui/styles';

const EditarPessoa = (): ReactElement => {

    const dispatch = useDispatch();

    const { buscar } = usePessoa(); 
    const { id } = useParams<{id: string}>();

    const navigate = useNavigate();

    const [nome,setNome] = useState<string>('');
    const [email,setEmail] = useState<string>('');
    const [altura,setAltura] = useState<number>();
    const [endereco,setEndereco] = useState<string>();
    const [senha,setSenha] = useState<string>('');
    const [dataCadastro,setDataCadastro] = useState<Date>();
    const [buscarError,setBuscarErro] = useState<boolean>(false);

    const buscarDados = async(): Promise<void> => {
        let dados = await buscar();
    
        if(typeof dados === 'string') {
            toast.error(dados);  
            setBuscarErro(true);       
        } else {                
            setNome(dados.nome);
            setEmail(dados.email);
            setAltura(Number(dados.altura.toFixed(2)));
            setEndereco(dados.endereco);
            setSenha(dados.senha);
            setDataCadastro(dados.dataCadastro);             
        }
    }

    useEffect(() => {
        buscarDados();
    },[]);

    const atualizarDados = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault();

        let dataAtualizacao = new Date();

        dispatch(atualizar({
            'pessoa': id,
            'nome': nome,
            'email': email,
            'altura': altura,
            'endereco': endereco,
            'senha': senha,
            'dataCadastro': dataCadastro,
            'dataAtualizacao': dataAtualizacao.toISOString()
        })); 

        navigate('/editarpessoa/1', {replace: true});
    }

    return(
        <AppLayout>
            {
                buscarError
                ?
                    <div className={pageContainer}>
                        Não foi possível carregar os dados
                    </div>
                :
                    <div className={pageContainer}>
                        <form onSubmit={atualizarDados}>
                            <div className={formGroup}>
                                <label className={labelClass}>
                                    Nome<span className={requiredClass}>*</span>
                                </label>
                                <Input 
                                    type="text"                                    
                                    defaultValue={nome}
                                    onChange={(e) => setNome(e.target.value)} 
                                    required
                                /> 
                            </div>
                            <div className={formGroup}>
                                <label className={labelClass}>
                                    E-mail<span className={requiredClass}>*</span>
                                </label>
                                <Input 
                                    type="text"
                                    defaultValue={email}
                                    onChange={(e) => setEmail(e.target.value)} 
                                    required
                                /> 
                            </div>
                            <div className={formGroup}>
                                <label className={labelClass}>
                                    Altura<span className={requiredClass}>*</span>
                                </label>
                                <Input 
                                    type="text"
                                    defaultValue={altura}
                                    onChange={(e) => setAltura(parseInt(e.target.value))} 
                                    required
                                />  
                            </div>
                            <div className={formGroup}>
                                <label className={labelClass}>
                                    Endereço<span className={requiredClass}>*</span>
                                </label>
                                <Input 
                                    type="text"
                                    defaultValue={endereco}
                                    onChange={(e) => setEndereco(e.target.value)} 
                                    required
                                />
                            </div>
                            <div className={formGroup}>
                                <label className={labelClass}>
                                    Senha<span className={requiredClass}>*</span>
                                </label>
                                <Input 
                                    type="password"
                                    defaultValue={senha}
                                    onChange={(e) => setSenha(e.target.value)} 
                                    required
                                />
                            </div>
                            <div className={formGroup}>
                                <Button type="submit" variant="primary" className="cursor-pointer">Atualizar</Button>
                            </div>
                        </form>
                    </div>
            }
        </AppLayout>
    )
}

export default EditarPessoa;
