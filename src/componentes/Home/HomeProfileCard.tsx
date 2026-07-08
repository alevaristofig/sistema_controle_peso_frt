import { ReactElement } from 'react';
import { VscPerson } from 'react-icons/vsc';

import { SvgIconComponent } from '../../types/icon';
import HomeCard from './HomeCard';
import HomeSectionHeader from './HomeSectionHeader';
import HomeActionLink from './HomeActionLink';

type HomeProfileCardProps = {
    nome: string;
    altura?: number;
    endereco: string;
    pessoaId?: number;
};

const HomeProfileCard = ({
    nome,
    altura,
    endereco,
    pessoaId,
}: HomeProfileCardProps): ReactElement => {
    return (
        <HomeCard>
            <HomeSectionHeader
                icon={VscPerson as SvgIconComponent}
                title="Perfil"
                iconBgClass="bg-green-100 text-green-700"
                action={
                    pessoaId ? (
                        <HomeActionLink to={`/editarpessoa/${pessoaId}`} variant="outline">
                            Editar
                        </HomeActionLink>
                    ) : undefined
                }
            />
            <dl className="space-y-3">
                <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">Nome</dt>
                    <dd className="mt-0.5 text-sm text-slate-700">{nome || '—'}</dd>
                </div>
                <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">Altura</dt>
                    <dd className="mt-0.5 text-sm text-slate-700">
                        {altura ? `${altura} m` : '—'}
                    </dd>
                </div>
                <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">Endereço</dt>
                    <dd className="mt-0.5 text-sm text-slate-700">{endereco || '—'}</dd>
                </div>
            </dl>
        </HomeCard>
    );
};

export default HomeProfileCard;
