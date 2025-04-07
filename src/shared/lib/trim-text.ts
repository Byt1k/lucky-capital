export const trimText = (text: string, limit: number, replacer = '...'): string => {
    if (text.length > limit) {
        const res = text.split('').splice(0, limit)
        return [...res, replacer].join('')
    } else {
        return text
    }
}
