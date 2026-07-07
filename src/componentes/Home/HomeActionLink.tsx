import { ReactElement } from 'react';
import { Link } from 'react-router-dom';

type HomeActionLinkProps = {
    to?: string;
    href?: string;
    children: React.ReactNode;
    variant?: 'primary' | 'outline';
};

const variantClasses = {
    primary: 'bg-emerald-600 text-white hover:bg-emerald-700',
    outline: 'border border-emerald-600 text-emerald-600 hover:bg-emerald-50',
};

const baseClasses =
    'inline-flex items-center rounded-lg px-4 py-2 text-sm font-medium transition-colors';

const HomeActionLink = ({
    to,
    href,
    children,
    variant = 'primary',
}: HomeActionLinkProps): ReactElement => {
    const className = `${baseClasses} ${variantClasses[variant]}`;

    if (href) {
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
                {children}
            </a>
        );
    }

    return (
        <Link to={to ?? '/'} className={className}>
            {children}
        </Link>
    );
};

export default HomeActionLink;
