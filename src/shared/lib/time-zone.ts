import { useMemo } from 'react'
import { SelectOptionType } from '../ui/select/select'
import { useTranslation } from './translations'

export const useTimeZone = () => {
    const { t } = useTranslation()

    const timezone = useMemo(() => {
        const offsetMinutes = new Date().getTimezoneOffset()
        return -offsetMinutes / 60
    }, [])

    const timezoneOptions = useMemo(() => {
        const res: SelectOptionType[] = []

        for (let i = -12; i <= 14; i++) {
            // @ts-ignore
            res.push({ value: i.toString(), label: t(`timezones.${i.toString()}`) })
        }

        return res
    }, [])

    return { timezone, timezoneOptions }
}
