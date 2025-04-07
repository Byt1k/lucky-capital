export const getTomorrow = (): string => {
    let today = new Date()
    today.setDate(today.getDate() + 1)
    return today.toString()
}
