'use client'

import {useState} from "react";
import {Country} from "@/app/exercises/public-holiday-app/type/Country";
import HolidayList from "@/app/exercises/public-holiday-app/components/HolidayList";

export const HolidayApp = ({countries}: {
    countries: Country[]
}) => {
    const [countryIso, setCountryIso] = useState(countries[0].iso)

    return (
        <div className={'h-full w-full flex flex-col gap-4 *:shrink-0 *:grow-0 '}>
            <select
                className={'w-32'}
                value={countryIso}
                onChange={e => setCountryIso(e.target.value)}
            >
                {countries.map(country =>
                    <option value={country.iso} key={country.iso}>{country.name}</option>
                )}
            </select>

            <HolidayList iso={countryIso}/>
        </div>
    )
}
