import { ReactElement } from 'react';
import { NavLink } from 'react-router-dom';

import { SidebarNavItemConfig } from './sidebarNavItems';

type SidebarNavItemProps = {
    item: SidebarNavItemConfig;
    userId?: number;
};

const SidebarNavItem = ({ item, userId }: SidebarNavItemProps): ReactElement => {
    const Icon = item.icon;
    const path = item.getPath(userId);

    return (
        <NavLink
            to={path}
            end={item.end}
            className={({ isActive }) =>
                [
                    'flex items-center gap-3 px-4 py-3 text-sm transition-colors',
                    'text-white/70 hover:bg-white/10 hover:text-white',
                    isActive ? 'bg-white/15 font-medium text-white' : '',
                ].join(' ')
            }
        >
            <Icon size={22} className="shrink-0" />
            <span className="truncate max-sm:hidden">{item.label}</span>
        </NavLink>
    );
};

export default SidebarNavItem;
