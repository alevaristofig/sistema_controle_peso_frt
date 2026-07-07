import { ReactElement } from 'react';
import { GiWeightLiftingUp } from 'react-icons/gi';

import { SvgIconComponent } from '../../types/icon';
import { ITreino } from '../../interfaces/treino/treino.interface';
import HomeCard from './HomeCard';
import HomeSectionHeader from './HomeSectionHeader';
import HomeActionLink from './HomeActionLink';

type HomeTrainingCardProps = {
    treinosFeitos: ITreino[];
    treinosNaoFeitos: ITreino[];
};

const HomeTrainingContent = ({
    treinosFeitos,
    treinosNaoFeitos,
}: HomeTrainingCardProps): ReactElement => {
    const feitosCount = treinosFeitos.length;
    const naoFeitosCount = treinosNaoFeitos.length;

    if (feitosCount === 0 && naoFeitosCount === 0) {
        return (
            <p className="text-sm italic text-slate-500">
                Não existem registros de treinos para exibir
            </p>
        );
    }

    return (
        <div className="flex flex-wrap gap-4">
            <div className="rounded-lg bg-emerald-50 px-4 py-3">
                <p className="text-xs font-medium uppercase tracking-wide text-emerald-600">
                    Feitos
                </p>
                <p className="mt-1 text-2xl font-bold text-emerald-700">{feitosCount}</p>
            </div>
            <div className="rounded-lg bg-amber-50 px-4 py-3">
                <p className="text-xs font-medium uppercase tracking-wide text-amber-600">
                    Não Feitos
                </p>
                <p className="mt-1 text-2xl font-bold text-amber-700">{naoFeitosCount}</p>
            </div>
        </div>
    );
};

const HomeTrainingCard = ({
    treinosFeitos,
    treinosNaoFeitos,
}: HomeTrainingCardProps): ReactElement => {
    return (
        <HomeCard>
            <HomeSectionHeader
                icon={GiWeightLiftingUp as SvgIconComponent}
                title="Treinos"
                iconBgClass="bg-orange-100 text-orange-600"
                action={
                    <HomeActionLink to="/treino/0" variant="outline">
                        Ver Treinos
                    </HomeActionLink>
                }
            />
            <HomeTrainingContent
                treinosFeitos={treinosFeitos}
                treinosNaoFeitos={treinosNaoFeitos}
            />
        </HomeCard>
    );
};

export default HomeTrainingCard;
