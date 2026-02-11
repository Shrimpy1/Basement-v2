'use server'

import {experienceFormSchema, FormErrors} from "@/app/exercises/linkedIn-exp-form/schema/FormSchema";
import {z} from "zod";
import {ExperienceFormState} from "@/app/exercises/linkedIn-exp-form/components/ExperienceForm";

export const validateForm = async (prevState: ExperienceFormState, formData: FormData) => {
    const rawData = Object.fromEntries(formData.entries())

    console.log(rawData)

    const result = experienceFormSchema.safeParse(rawData)

    if (!result.success) {
        console.log("Error: ", z.flattenError(result.error))
        const errors: FormErrors = z.flattenError(result.error)

        return {
            errors: errors,
            success: false
        }
    }

    const data = result.data

    console.log("Data: ", data)

    return {success: true, errors: undefined}
}
