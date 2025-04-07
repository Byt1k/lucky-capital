import { axiosInstance } from '@/kernel/axios-instance'
import { Locale } from '@/shared/lib/localization'

export const signUpAction = ({ code, ...dto }: UserRegisterDto) => {
    return axiosInstance.post(`/reg-codes/${code}/register`, dto)
}

interface UserRegisterDto {
    code: string
    name: string
    email: string
    telegramUsername: string
    whatsAppPhoneNumber: string
    password: string
    preferredCulture: Locale
    timezoneOffset: number
}
