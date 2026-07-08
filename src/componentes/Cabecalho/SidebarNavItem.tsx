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
            style={{ textDecoration: 'none' }}
            className={({ isActive }) =>
                [
                    'flex items-center gap-3 px-4 py-3 text-sm transition-colors',
                    'hover:bg-white/10',
                    isActive ? 'active bg-white/20 font-medium' : '',
                ].join(' ')
            }
        >
            <Icon size={22} className="shrink-0" />
            <span className="truncate max-sm:hidden">{item.label}</span>
        </NavLink>
    );
};

export default SidebarNavItem;
