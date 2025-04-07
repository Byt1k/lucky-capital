import { axiosInstance } from '@/kernel/axios-instance'
import { Locale } from '@/shared/lib/localization'
import { UserRole } from '../model/domain'

export const createUser = (dto: CreateUserDto): Promise<{ id: string }> =>
    axiosInstance.post<{ id: string }>('/accounts', dto).then(res => res.data)

interface CreateUserDto {
    name: string
    email: string
    telegramUsername: string
    whatsAppPhoneNumber: string
    role: UserRole
    preferredCulture: Locale
}
