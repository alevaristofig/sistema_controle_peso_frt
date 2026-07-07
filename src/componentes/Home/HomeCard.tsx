import { ReactElement, ReactNode } from 'react';

type HomeCardProps = {
    children: ReactNode;
    className?: string;
};

const HomeCard = ({ children, className = '' }: HomeCardProps): ReactElement => {
    return (
        <div
            className={`rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md ${className}`}
        >
            {children}
        </div>
    );
};

export default HomeCard;
