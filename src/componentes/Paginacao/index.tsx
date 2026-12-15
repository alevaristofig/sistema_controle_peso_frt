import { ReactElement } from 'react';
import { Link } from 'react-router-dom';

type PaginacaoProps = {
    dadosPaginacao: {
        totalPages: number;
        number: number;
    };
    url: string;
};

const linkBase =
    'border border-slate-300 px-3 py-2 text-sm no-underline';
const linkAtivo =
    'border border-l-0 border-slate-300 bg-slate-700 px-3 py-2 text-sm text-white no-underline';
const linkHover = 'text-slate-700 hover:bg-slate-50';
const linkDesabilitado =
    'cursor-not-allowed border border-slate-300 px-3 py-2 text-sm text-slate-400 bg-slate-100';

const Paginacao = ({ dadosPaginacao, url }: PaginacaoProps): ReactElement => {
    const paginaAtualBackend = dadosPaginacao.number;
    const totalPages = dadosPaginacao.totalPages;
    const naPrimeira = paginaAtualBackend === 0;
    const naUltima = paginaAtualBackend === totalPages - 1;

    const montarLinks = (): ReactElement[] => {
        const links: ReactElement[] = [];

        links.push(
            <li key="first">
                {naPrimeira ? (
                    <span className={`rounded-l-lg ${linkDesabilitado}`}>Primeiro</span>
                ) : (
                    <Link
                        to={`/${url}/1`}
                        className={`rounded-l-lg ${linkBase} ${linkHover}`}
                    >
                        Primeiro
                    </Link>
                )}
            </li>
        );

        for (let i = 1; i <= totalPages; i++) {
            const paginaBackend = i - 1;
            const ehAtual = paginaBackend === paginaAtualBackend;

            links.push(
                <li key={i}>
                    {ehAtual ? (
                        <span className={`${linkAtivo} border-l-0`}>{i}</span>
                    ) : (
                        <Link
                            to={`/${url}/${i}`}
                            className={`border-l-0 ${linkBase} ${linkHover}`}
                        >
                            {i}
                        </Link>
                    )}
                </li>
            );
        }

        links.push(
            <li key="last">
                {naUltima ? (
                    <span className={`rounded-r-lg border-l-0 ${linkDesabilitado}`}>Último</span>
                ) : (
                    <Link
                        to={`/${url}/${totalPages}`}
                        className={`rounded-r-lg border-l-0 ${linkBase} ${linkHover}`}
                    >
                        Último
                    </Link>
                )}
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
