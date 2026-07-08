import { ReactElement, ReactNode } from 'react';

import Button from './Button';

type ModalProps = {
    show: boolean;
    title?: string;
    children: ReactNode;
    onConfirm?: () => void;
    confirmLabel?: string;
};

const Modal = ({
    show,
    title,
    children,
    onConfirm,
    confirmLabel = 'Confirmar',
}: ModalProps): ReactElement | null => {
    if (!show) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
                {title && <h4 className="mb-4 text-lg font-semibold text-green-700">{title}</h4>}
                <div className="text-slate-700">{children}</div>
                {onConfirm && (
                    <div className="mt-6 flex justify-end">
                        <Button onClick={onConfirm}>{confirmLabel}</Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Modal;
