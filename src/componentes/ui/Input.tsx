import { InputHTMLAttributes, ReactElement } from 'react';

import { inputClass } from './styles';

type InputProps = InputHTMLAttributes<HTMLInputElement>;

const Input = ({ className = '', ...props }: InputProps): ReactElement => {
    return <input className={`${inputClass} ${className}`.trim()} {...props} />;
};

export default Input;
