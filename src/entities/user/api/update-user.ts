import { axiosInstance } from '@/kernel/axios-instance'
import { Locale } from '@/shared/lib/localization'

export const updateUser = (id: string, dto: UpdateUserDto): Promise<void> =>
    axiosInstance.put(`/accounts/${id}`, dto).then(res => res.data)

interface UpdateUserDto {
    name: string
    telegramUsername: string
    preferredCulture: Locale
    timezoneOffset: number
}
