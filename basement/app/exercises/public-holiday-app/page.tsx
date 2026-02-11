import {HolidayApp} from "@/app/exercises/public-holiday-app/components/HolidayApp";
import Providers from "@/app/exercises/public-holiday-app/providers/Providers";
import {parseCountry} from "@/app/exercises/public-holiday-app/type/Country";

const App = async () => {
    const data = await fetch('https://openholidaysapi.org/Countries?languageIsoCode=EN')
    const json = await data.json()
    const countries = json.map(v => parseCountry(v))

    return (
        <Providers>
            <HolidayApp countries={countries}/>
        </Providers>
    )
}

export default App
