import { axiosInstance } from '@/kernel/axios-instance'
import { Locale } from '@/shared/lib/localization'
import { boolean } from 'zod'

export const disableAccount = (
    id: string,
    isDisabled: boolean,
): Promise<void> =>
    axiosInstance
        .post(`/accounts/${id}/disable`, { isDisabled })
        .then(res => res.data)

export interface UpdateCurrentUserDto {
    name: string
    telegramUsername: string
    preferredCulture: Locale
    timezoneOffset: number
}
