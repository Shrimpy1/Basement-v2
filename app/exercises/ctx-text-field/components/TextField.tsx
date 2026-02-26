import {ReactNode, useId} from "react";
import {TextFieldContext} from "@/app/exercises/ctx-text-field/context/TextFieldContext";

export const TextField = ({children, id}: {
    children: ReactNode,
    id?: string,
    required?: boolean,
    disabled?: boolean
}) => {
    const rand = useId()

    return (
        <TextFieldContext.Provider value={{id: id !== undefined ? id : rand}}>
            {children}
        </TextFieldContext.Provider>
    )
}
