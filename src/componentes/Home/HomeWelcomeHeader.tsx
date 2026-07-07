import { ReactElement } from 'react';

type HomeWelcomeHeaderProps = {
    nome: string;
};

const HomeWelcomeHeader = ({ nome }: HomeWelcomeHeaderProps): ReactElement => {
    return (
        <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-800">
                Olá{nome ? `, ${nome}` : ''}
            </h1>
            <p className="mt-1 text-sm text-slate-500">Resumo do seu progresso</p>
        </div>
    );
};

export default HomeWelcomeHeader;
