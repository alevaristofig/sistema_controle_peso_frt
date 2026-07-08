import { ReactElement } from 'react';
import { Link } from 'react-router-dom';

type PaginacaoProps = {
    pesos: {
        totalPages: number;
    };
    url: string;
};

const Paginacao = ({ pesos, url }: PaginacaoProps): ReactElement => {
    const montarLinks = (): ReactElement[] => {
        const links: ReactElement[] = [];

        links.push(
            <li key="first">
                <Link
                    to={`/${url}/0`}
                    className="rounded-l-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 no-underline"
                >
                    Primeiro
                </Link>
            </li>
        );

        for (let i = 1; i < pesos.totalPages + 1; i++) {
            links.push(
                <li key={i}>
                    <Link
                        to={`/${url}/${i - 1}`}
                        className="border border-l-0 border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 no-underline"
                    >
                        {i}
                    </Link>
                </li>
            );
        }

        links.push(
            <li key="last">
                <Link
                    to={`/${url}/${pesos.totalPages - 1}`}
                    className="rounded-r-lg border border-l-0 border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 no-underline"
                >
                    Último
                </Link>
            </li>
        );

        return links;
    };

    return (
        <div className="mt-4">
            <nav aria-label="Navegação das páginas">
                <ul className="flex flex-wrap justify-center">{montarLinks()}</ul>
            </nav>
        </div>
    );
};

export default Paginacao;
