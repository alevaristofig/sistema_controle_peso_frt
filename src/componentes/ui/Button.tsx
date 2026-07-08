import { ButtonHTMLAttributes, ReactElement } from 'react';

import { btnBase, btnDanger, btnInfo, btnPrimary, btnSuccess } from './styles';

type ButtonVariant = 'primary' | 'success' | 'info' | 'danger';

const variantMap: Record<ButtonVariant, string> = {
    primary: btnPrimary,
    success: btnSuccess,
    info: btnInfo,
    danger: btnDanger,
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
};

const Button = ({ variant = 'primary', className = '', ...props }: ButtonProps): ReactElement => {
    return <button className={`${variantMap[variant]} ${className}`.trim()} {...props} />;
};

export default Button;
