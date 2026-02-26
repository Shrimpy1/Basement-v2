'use client'

import React from "react";
import Form, {FormProps} from "next/form";

type SearchBarProps = {
    inputProps?: React.InputHTMLAttributes<HTMLInputElement>,
    defaultSearchValue?: string
} & FormProps

const SearchBar = ({
                       inputProps = {},
                       action = '',
                       defaultSearchValue = '',
                       ...props
                   }: SearchBarProps) => {
    const {className, ...rest} = inputProps

    return (
        <Form
            action={action}
            {...props}
        >
            <label
                className={`flex border border-[#3c424c] rounded-sm text-[#3c424c] py-1 px-3 gap-2 focus-within:text-white focus-within:border-white`}
            >
                Search:
                <input
                    defaultValue={defaultSearchValue}
                    {...rest}
                    className={`${className} focus:outline-none w-full`}
                />
            </label>
        </Form>
    );
};

export default SearchBar;
