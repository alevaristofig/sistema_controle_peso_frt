import { ITreinoComponente } from '../../interfaces/treino/treino-componente.interface';
import { cardClass, cardTitleClass } from '../ui/styles';

interface ITreinos {
    treinosDados: ITreinoComponente;
}

const formatarDiaSemana = (dataFormatacao: Date): string => {
    const data = new Date(dataFormatacao);

    switch (data.getDay()) {
        case 0:
            return 'Domingo';
        case 1:
            return 'Segunda-Feira';
        case 2:
            return 'Terça-Feira';
        case 3:
            return 'Quarta-Feira';
        case 4:
            return 'Quinta-Feira';
        case 5:
            return 'Sexta-Feira';
        case 6:
            return 'Sabado';
        default:
            return '';
    }
};

const formatarData = (data: Date): string => {
    return new Date(data).toLocaleDateString();
};

const Treinos: React.FC<ITreinos> = ({ treinosDados }) => {
    if (typeof treinosDados.dados !== 'object') {
        return null;
    }

    return (
        <>
            {treinosDados.dados.map((d, i) => (
                <div className="mb-4 w-full sm:w-1/2 lg:w-1/4 sm:px-2" key={i}>
                    <div className={cardClass}>
                        <h5 className={cardTitleClass}>{d.exercicio.nome}</h5>
                        <p className="mt-1 text-sm text-slate-600">
                            {formatarDiaSemana(d.dataCadastro)} {formatarData(d.dataCadastro)}
                        </p>
                        <label className="mt-2 block text-sm font-medium text-slate-700">
                            {d.treino === 'S' ? 'Feito' : 'Não Feito'}
                        </label>
                    </div>
                </div>
            ))}
        </>
    );
};

export default Treinos;
