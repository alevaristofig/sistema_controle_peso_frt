import { ReactElement, useState } from 'react';

import { authService } from '../../service/auth';
import { IPessoa } from '../../interfaces/pessoa/pessoa.interface';

import SidebarAvatar from './SidebarAvatar';
import SidebarNavItem from './SidebarNavItem';
import { sidebarNavItems } from './sidebarNavItems';

const Cabecalho = (): ReactElement => {
    const [dadosPessoa] = useState<IPessoa | null>(authService.getUser());

    return (
        <aside className="app-sidebar fixed inset-y-0 left-0 z-40 flex w-[200px] flex-col overflow-y-auto bg-gradient-to-b from-green-700 to-green-900 text-white shadow-lg max-sm:w-full max-sm:h-[60px] max-sm:flex-row max-sm:items-center max-sm:overflow-x-auto max-sm:overflow-y-hidden">
            <div className="max-sm:hidden">
                <SidebarAvatar />
            </div>

            <nav className="sidebar-nav flex flex-1 flex-col pb-4 max-sm:flex-row max-sm:pb-0">
                {sidebarNavItems.map((item) => (
                    <SidebarNavItem
                        key={item.label}
                        item={item}
                        userId={dadosPessoa?.id}
                    />
                ))}
            </nav>
        </aside>
    );
};

export default Cabecalho;
