import { ReactElement } from 'react';
import { Link } from 'react-router-dom';

type HomeActionLinkProps = {
    to?: string;
    href?: string;
    children: React.ReactNode;
    variant?: 'primary' | 'outline';
};

const variantClasses = {
    primary: 'bg-green-700 text-white hover:bg-green-800',
    outline: 'border border-green-700 text-green-700 hover:bg-green-50',
};

const baseClasses =
    'inline-flex items-center rounded-lg px-4 py-2 text-sm font-medium no-underline transition-colors hover:no-underline';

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
