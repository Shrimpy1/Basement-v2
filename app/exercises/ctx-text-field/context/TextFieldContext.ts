import {createContext, useContext} from "react";

export type TextFieldContext = {
    id: string,
    required?: boolean,
    disabled?: boolean
}

export const TextFieldContext = createContext<TextFieldContext | null>(null)

export const useTextFieldContext = () => {
    const context = useContext(TextFieldContext)

    if (!context) throw Error('TextField components should be place within <TextField>')

    return context
}
