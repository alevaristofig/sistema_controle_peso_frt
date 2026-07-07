import { ReactElement, ReactNode } from 'react';

import Cabecalho from '../Cabecalho';

type AppLayoutProps = {
    children: ReactNode;
};

const AppLayout = ({ children }: AppLayoutProps): ReactElement => {
    return (
        <div className="min-h-screen bg-slate-50">
            <Cabecalho />
            <main className="ml-[200px] min-h-screen p-4 sm:p-6 max-sm:ml-0 max-sm:pt-[72px]">
                {children}
            </main>
        </div>
    );
};

export default AppLayout;
