import { axiosInstance } from '@/kernel/axios-instance'
import { Locale } from '@/shared/lib/localization'

export const updateMe = (dto: UpdateCurrentUserDto): Promise<void> =>
    axiosInstance.put('/accounts/me', dto).then(res => res.data)

export interface UpdateCurrentUserDto {
    name?: string
    telegramUsername?: string
    preferredCulture?: Locale
    timezoneOffset?: number
}
