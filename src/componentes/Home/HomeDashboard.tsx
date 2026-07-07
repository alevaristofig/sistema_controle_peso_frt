import { ReactElement } from 'react';

import { UseHomeDataReturn } from '../../hooks/Home/useHomeData';
import HomeWelcomeHeader from './HomeWelcomeHeader';
import HomeProfileCard from './HomeProfileCard';
import HomeWeightCard from './HomeWeightCard';
import HomeTrainingCard from './HomeTrainingCard';
import HomeGuideCard from './HomeGuideCard';

type HomeDashboardProps = Omit<UseHomeDataReturn, 'buscarError' | 'isLoading'>;

const HomeDashboard = ({
    dadosPessoa,
    nome,
    altura,
    endereco,
    primeiroPeso,
    ultimoPeso,
    treinosFeitos,
    treinosNaoFeitos,
}: HomeDashboardProps): ReactElement => {
    return (
        <div className="mx-auto max-w-5xl">
            <HomeWelcomeHeader nome={nome} />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <HomeProfileCard
                    nome={nome}
                    altura={altura}
                    endereco={endereco}
                    pessoaId={dadosPessoa?.id}
                />
                <HomeWeightCard primeiroPeso={primeiroPeso} ultimoPeso={ultimoPeso} />
                <HomeTrainingCard
                    treinosFeitos={treinosFeitos}
                    treinosNaoFeitos={treinosNaoFeitos}
                />
                <HomeGuideCard />
            </div>
        </div>
    );
};

export default HomeDashboard;
