import { ReactElement, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from 'react-router';
import { ToastContainer } from "react-toastify";

import { RootState } from "../../redux/root-reducer";
import { atualizar, buscar } from "../../redux/historicomedico/slice";

import AppLayout from "../../componentes/Layout/AppLayout";
import ModalToken from '../../componentes/Token';
import Button from '../../componentes/ui/Button';
import Input from '../../componentes/ui/Input';
import { formGroup, labelClass, pageContainer, requiredClass } from '../../componentes/ui/styles';

const EditarHistoricoMedico = (): ReactElement => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { modalToken, historicosMedicos, loading } = useSelector((state: RootState) => state.historicoMedico);
    const { id } = useParams();

    const [descricao, setDescricao] = useState<string>('');
    const [remedio, setRemedio] = useState<string>('');


    useEffect(() => {
        const historicosMedicosAtual = historicosMedicos.dados?.[0];

        if (!loading && Number(historicosMedicosAtual?.id) !== Number(id)) {
            dispatch(buscar({ id }));
            return;
        }

        // Quando os dados chegarem, popula os states
        if (historicosMedicos.dados && historicosMedicos.dados.length > 0) {
            const historicoMedicoData = historicosMedicos.dados[0];

            setDescricao(historicoMedicoData.descricao);
            setRemedio(historicoMedicoData.remedio);
        }
    }, [id, historicosMedicos.dados, dispatch]);

    const atualizarHistoricoMedico = (e: React.FormEvent<HTMLFormElement>): void => {
        e.preventDefault();        

        dispatch(atualizar({
            id,
            descricao,
            remedio,
        }));

        setTimeout(() => {
            navigate('/historicomedico/1', { replace: true });
        }, 6000);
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
                <form onSubmit={atualizarHistoricoMedico}>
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
                        <Button type="submit" variant="primary" className="cursor-pointer" disabled={loading}>
                            Atualizar
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    )
}

export default EditarHistoricoMedico;
