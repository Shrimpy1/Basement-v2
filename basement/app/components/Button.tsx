import React from "react";
import Link from "next/link";

type ButtonProps = {
    href?: string,
} & React.ButtonHTMLAttributes<HTMLButtonElement>

const Button = ({children, href, onClick, disabled, ...props}: ButtonProps) => {
    const baseClasses = 'bg-white px-6 py-3 rounded-full text-black hover:bg-white/70 cursor-pointer transition'

    if (href && !disabled) return (
        <Link
            href={href}
            className={`${baseClasses}`}
        >
            {children}
        </Link>
    )

    return (
        <button
            className={`${baseClasses}`}
            onClick={onClick}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
