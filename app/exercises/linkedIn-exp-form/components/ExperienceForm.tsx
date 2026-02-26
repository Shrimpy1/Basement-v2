'use client'

import React, {useActionState, useState} from "react";
import {validateForm} from "@/app/exercises/linkedIn-exp-form/actions/FormValidation";
import {FormErrors} from "@/app/exercises/linkedIn-exp-form/schema/FormSchema";
import TextField from "@/app/exercises/linkedIn-exp-form/components/TextField";

export type ExperienceFormState = {
    success: boolean,
    errors?: FormErrors
}

const initialState: ExperienceFormState = {
    success: false
}

export const ExperienceForm = () => {
    const [isWorking, setIsWorking] = useState(false)
    const [state, formAction, pending] = useActionState<ExperienceFormState, FormData>(validateForm, initialState)

    const etErr = state.errors?.fieldErrors.employment_type

    return (
        <form action={formAction} className={'flex flex-col gap-4'}>
            <TextField name={'job_title'} required label={'Job Title'}
                       error={state.errors?.fieldErrors.job_title}/>

            <label htmlFor="employment_type">Employment Type</label>
            <select name={'employment_type'} className={'bg-white'}>
                <option value="full_time">Full Time</option>
                <option value="part_time">Part Time</option>
                <option value="out_source">Out Source</option>
            </select>
            {etErr && <span className={'text-red-800'}>{etErr[0]}</span>}

            <TextField name={'company'} required label={"Company"} error={state.errors?.fieldErrors.company}/>

            <label>
                <input name={'is_current'} type={'checkbox'} checked={isWorking}
                       onChange={e => setIsWorking(e.target.checked)}/>
                I am currently working in this role
            </label>

            <TextField name={'start_date'} type={'date'} required label={'Start Date'}
                       error={state.errors?.fieldErrors.start_date}/>

            <TextField name={'end_date'} type={'date'} required={!isWorking} label={'End Date'} disabled={isWorking}
                       error={state.errors?.fieldErrors.end_date}/>

            <button type={'submit'} disabled={pending}>Submit</button>

            {state.errors?.fieldErrors.company && <div>{state.errors.fieldErrors.company[1]}</div>}
            {state.success && "Form submitted successfully"}
        </form>
    );
};
