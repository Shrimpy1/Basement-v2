import {useTextFieldContext} from "@/app/exercises/ctx-text-field/context/TextFieldContext";
import {HTMLInputTypeAttribute} from "react";

export const Input = ({type}: {
    type?: HTMLInputTypeAttribute,
}) => {
    const context = useTextFieldContext()

    return <input name={context.id} type={type} required={context.required} disabled={context.disabled}
                  className={`${context.disabled ? 'bg-neutral-500' : 'bg-white'}`}/>
}
