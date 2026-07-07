import { ReactElement } from 'react';

const HomeErrorState = (): ReactElement => {
    return (
        <div className="mx-auto max-w-lg rounded-xl border border-red-100 bg-red-50 p-8 text-center">
            <p className="text-lg font-medium text-red-700">Não foi possível carregar os dados</p>
            <p className="mt-2 text-sm text-red-500">
                Tente novamente mais tarde ou entre em contato com o administrador do sistema.
            </p>
        </div>
    );
};

export default HomeErrorState;
