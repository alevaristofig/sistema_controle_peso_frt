import { ReactElement } from 'react';
import { MdLibraryBooks } from 'react-icons/md';

import { SvgIconComponent } from '../../types/icon';
import { GUIA_ALIMENTAR_URL } from '../../constants/home.constants';
import HomeCard from './HomeCard';
import HomeSectionHeader from './HomeSectionHeader';
import HomeActionLink from './HomeActionLink';

const HomeGuideCard = (): ReactElement => {
    return (
        <HomeCard>
            <HomeSectionHeader
                icon={MdLibraryBooks as SvgIconComponent}
                title="Guia Alimentar"
                iconBgClass="bg-teal-100 text-teal-600"
                action={
                    <HomeActionLink href={GUIA_ALIMENTAR_URL} variant="outline">
                        Abrir PDF
                    </HomeActionLink>
                }
            />
            <p className="text-sm text-slate-600">
                Consulte o{' '}
                <a
                    href={GUIA_ALIMENTAR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-emerald-600 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-700"
                >
                    Guia Alimentar Para a População Brasileira
                </a>{' '}
                para orientações sobre alimentação saudável.
            </p>
        </HomeCard>
    );
};

export default HomeGuideCard;
