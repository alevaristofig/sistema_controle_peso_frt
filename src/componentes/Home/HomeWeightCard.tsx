import { ReactElement } from 'react';
import { LiaWeightHangingSolid } from 'react-icons/lia';

import { SvgIconComponent } from '../../types/icon';
import { IPeso } from '../../interfaces/peso/peso.interface';
import HomeCard from './HomeCard';
import HomeSectionHeader from './HomeSectionHeader';
import HomeActionLink from './HomeActionLink';

type HomeWeightCardProps = {
    primeiroPeso: IPeso | null;
    ultimoPeso: IPeso | null;
};

type MetricBadgeProps = {
    value: number;
    invertColors?: boolean;
};

const MetricBadge = ({ value, invertColors = false }: MetricBadgeProps): ReactElement => {
    const isPositive = value > 0;
    const isLoss = invertColors ? isPositive : !isPositive;
    const colorClass = isLoss
        ? 'bg-emerald-50 text-emerald-700'
        : 'bg-amber-50 text-amber-700';
    const actionLabel = isLoss ? 'Perdeu' : 'Ganhou';

    return (
        <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${colorClass}`}>
            {actionLabel}: {Math.abs(value).toFixed(2)}
        </span>
    );
};

const HomeWeightCard = ({ primeiroPeso, ultimoPeso }: HomeWeightCardProps): ReactElement => {
    const hasData = primeiroPeso && ultimoPeso;
    const pesoDiff = hasData ? primeiroPeso.valor - ultimoPeso.valor : 0;
    const imcDiff = hasData ? primeiroPeso.imc - ultimoPeso.imc : 0;

    return (
        <HomeCard>
            <HomeSectionHeader
                icon={LiaWeightHangingSolid as SvgIconComponent}
                title="Peso e IMC"
                iconBgClass="bg-violet-100 text-violet-600"
                action={
                    <HomeActionLink to="/peso/0" variant="outline">
                        Ver Pesos
                    </HomeActionLink>
                }
            />

            {hasData ? (
                <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-slate-50 p-3">
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                            Peso Inicial
                        </p>
                        <p className="mt-1 text-lg font-semibold text-slate-800">
                            {primeiroPeso.valor} kg
                        </p>
                    </div>
                    <div className="rounded-lg bg-slate-50 p-3">
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                            Peso Atual
                        </p>
                        <p className="mt-1 text-lg font-semibold text-slate-800">
                            {ultimoPeso.valor} kg
                        </p>
                    </div>
                    <div className="col-span-2 flex flex-wrap gap-2">
                        <MetricBadge value={pesoDiff} />
                    </div>
                    <div className="rounded-lg bg-slate-50 p-3">
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                            IMC Inicial
                        </p>
                        <p className="mt-1 text-lg font-semibold text-slate-800">
                            {primeiroPeso.imc}
                        </p>
                    </div>
                    <div className="rounded-lg bg-slate-50 p-3">
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                            IMC Atual
                        </p>
                        <p className="mt-1 text-lg font-semibold text-slate-800">
                            {ultimoPeso.imc}
                        </p>
                    </div>
                    <div className="col-span-2 flex flex-wrap gap-2">
                        <MetricBadge value={imcDiff} invertColors />
                    </div>
                </div>
            ) : (
                <p className="text-sm text-slate-500">Nenhum registro de peso encontrado.</p>
            )}
        </HomeCard>
    );
};

export default HomeWeightCard;
