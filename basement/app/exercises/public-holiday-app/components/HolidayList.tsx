'use client'

import {useQuery} from "@tanstack/react-query";
import {Holiday, parseHoliday} from "@/app/exercises/public-holiday-app/components/Holiday";

const THIS_YEAR = new Date().getFullYear()

const HolidayList = ({iso}: {
    iso: string
}) => {
    const {isPending, error, data, isFetching} = useQuery({
        queryKey: ['holiday', iso],
        queryFn: async () => {
            const data = await fetch(`https://openholidaysapi.org/PublicHolidays?countryIsoCode=${iso}&validFrom=${THIS_YEAR}-01-01&validTo=${THIS_YEAR}-12-31&languageIsoCode=EN`)
            return await data.json()
        }
    })

    if (isPending) return <div>Loading...</div>

    if (error) return <div>An error has occurred: {error.message}</div>

    const holidays: Holiday[] = data.map(v => parseHoliday(v))

    return (
        <div className={'flex flex-col'}>
            {isFetching && <div>Updating...</div>}
            <ul>
                {holidays.map(holiday =>
                    <li key={holiday.id}>{holiday.date.toDateString()} - {holiday.name}</li>
                )}
            </ul>
        </div>
    );
};

export default HolidayList;
