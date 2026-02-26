import {useTextFieldContext} from "@/app/exercises/ctx-text-field/context/TextFieldContext";
import {ReactNode} from "react";

export const Label = ({children}: {
    children: ReactNode
}) => {
    const context = useTextFieldContext()

    return (
        <label htmlFor={context.id}>{children} {context.required && '*'}</label>
    )
}
