export type Country = {
    name: string,
    iso: string
}

export const parseCountry = (json: any): Country => {
    return {
        name: json.name[0].text,
        iso: json.isoCode
    }
}
