import {z} from "zod"

export const experienceFormSchema = z.object({
    job_title: z.string("'Job Title' is required"),
    employment_type: z.string().optional(),
    company: z.string("'Company' is required"),
    is_current: z.preprocess(v => v === 'on', z.boolean()),
    start_date: z.iso.date("'Start Date' is required"),
    end_date: z.iso.date("'End Date' is required for past jobs").optional()
}).refine(input => {
    return !(!input.is_current && input.end_date === undefined);
})

export type ExperienceFormSchema = z.infer<typeof experienceFormSchema>

export type FormErrors = {
    formErrors: string[]
    fieldErrors: { [P in keyof ExperienceFormSchema]?: string[] | undefined }
}
