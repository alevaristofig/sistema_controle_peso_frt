import { ReactElement } from 'react';

type SpinnerProps = {
    className?: string;
};

const Spinner = ({ className = '' }: SpinnerProps): ReactElement => {
    return (
        <div
            className={`mt-3 h-8 w-8 animate-spin rounded-full border-4 border-green-200 border-t-green-700 ${className}`.trim()}
            role="status"
            aria-label="Carregando"
        />
    );
};

export default Spinner;
