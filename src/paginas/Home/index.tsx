import { ReactElement } from 'react';

import AppLayout from '../../componentes/Layout/AppLayout';
import HomeDashboard from '../../componentes/Home/HomeDashboard';
import HomeErrorState from '../../componentes/Home/HomeErrorState';
import useHomeData from '../../hooks/Home/useHomeData';

const Home = (): ReactElement => {
    const data = useHomeData();

    return (
        <AppLayout>
            {data.isLoading ? (
                <div className="flex items-center justify-center py-20">
                    <p className="text-sm text-slate-500">Carregando...</p>
                </div>
            ) : data.buscarError ? (
                <HomeErrorState />
            ) : (
                <HomeDashboard {...data} />
            )}
        </AppLayout>
    );
};

export default Home;
