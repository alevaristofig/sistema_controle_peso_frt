import { ReactElement, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';

import { RootState } from "../../redux/root-reducer";
import { buscar, atualizar } from "../../redux/exercicio/slice";

import useExercicio from "../../hooks/Exercicio/exercicioHook";

import AppLayout from "../../componentes/Layout/AppLayout";
import ModalToken from '../../componentes/Token';
import Button from '../../componentes/ui/Button';
import Input from '../../componentes/ui/Input';
import { formGroup, labelClass, pageContainer, requiredClass } from '../../componentes/ui/styles';


const EditarExercicio = (): ReactElement => {
    const { id } = useParams<{ id: string }>();

    const dispatch = useDispatch();
    const { modalToken, exercicios, loading } = useSelector((state: RootState) => state.exercicio);

    const [nome, setNome] = useState<string>('');
    const [frequencia, setFrequencia] = useState<string>('');
    const [tempo, setTempo] = useState<string>('');
    const [dataCadastro, setDataCadastro] = useState<string>('');

    const { formatarTempoInput, formatarTempoParaLong } = useExercicio();

    useEffect(() => {
        const exerciciosAtual = exercicios.dados?.[0];

        if (!loading && Number(exerciciosAtual?.id) !== Number(id)) {            
            dispatch(buscar({ id }));
            return;
        }

        // Quando os dados chegarem, popula os states
        if (exercicios.dados && exercicios.dados.length > 0) {            
            const exerciciosData = exercicios.dados[0];

            setNome(exerciciosData.nome);
            setFrequencia(exerciciosData.frequencia.toString());
            setTempo(Number(exerciciosData.tempo).toFixed(2));
            setDataCadastro(exerciciosData.dataCadastro.toString());
        }
    }, [id, exercicios.dados, dispatch])

    const mascaraTempo = (valor: string): void => {
        setTempo(formatarTempoInput(valor));
    };

    function salvarDados(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        dispatch(atualizar({
            'id': id,
            'nome': nome,
            'frequencia': frequencia,
            'tempo': formatarTempoParaLong(tempo),
        }));
    }

    return (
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
                            Frequência(em dias)<span className={requiredClass}>*</span>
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
                            Tempo(em minutos)<span className={requiredClass}>*</span>
                        </label>
                        <Input
                            type='text'
                            value={tempo}
                            onChange={(e) => mascaraTempo(e.target.value)}
                            inputMode="decimal"
                            required
                        />
                    </div>

                    <div className={formGroup}>
                        <Button type="submit" variant="primary" className='cursor-pointer'>Atualizar</Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    )
}

export default EditarExercicio;
