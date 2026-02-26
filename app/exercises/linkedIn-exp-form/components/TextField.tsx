import React from "react";

type TextFieldProps = {
    label?: string,
    error?: string[]
} & React.InputHTMLAttributes<HTMLInputElement>

const TextField = ({label, error, name, required, disabled, ...props}: TextFieldProps) => {
    return (
        <div className={'flex flex-col'}>
            {label && <label htmlFor={name}>{label} {required && '*'}</label>}
            <input name={name} {...props} disabled={disabled}
                   className={`${disabled ? 'bg-neutral-500' : 'bg-white'}`}/>
            {error && <span className={'text-red-800'}>{error[0]}</span>}
        </div>
    );
};

export default TextField;
