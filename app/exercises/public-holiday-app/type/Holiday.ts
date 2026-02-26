export type Holiday = {
    id: string
    name: string,
    date: Date
}

export const parseHoliday = (json: any): Holiday => {
    return {
        id: json.id,
        name: json.name[0].text,
        date: new Date(json.startDate)
    }
}
