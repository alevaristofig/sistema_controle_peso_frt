import { ReactElement, useState } from 'react';

import useToken from '../../hooks/Token/tokenHook';
import Modal from '../ui/Modal';

const ModalToken = (): ReactElement => {
    const { revalidarToken } = useToken();

    const [showModal, setShowModal] = useState<boolean>(true);

    const refreshToken = (): void => {
        revalidarToken();
        setShowModal(false);
    };

    return (
        <Modal
            show={showModal}
            title="O token expirou, favor revalidar o login"
            onConfirm={refreshToken}
            confirmLabel="Revalidar"
        >
            <p className="text-sm text-slate-600">Clique no botão abaixo para renovar sua sessão.</p>
        </Modal>
    );
};

export default ModalToken;
