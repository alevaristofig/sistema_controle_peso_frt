import { ReactElement, ReactNode } from 'react';

import { SvgIconComponent } from '../../types/icon';

type HomeSectionHeaderProps = {
    icon: SvgIconComponent;
    title: string;
    iconBgClass?: string;
    action?: ReactNode;
};

const HomeSectionHeader = ({
    icon: Icon,
    title,
    iconBgClass = 'bg-emerald-100 text-emerald-600',
    action,
}: HomeSectionHeaderProps): ReactElement => {
    return (
        <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${iconBgClass}`}>
                    <Icon size={20} />
                </div>
                <h2 className="text-base font-semibold text-slate-800">{title}</h2>
            </div>
            {action}
        </div>
    );
};

export default HomeSectionHeader;
