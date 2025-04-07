import { axiosInstance } from '@/kernel/axios-instance'

export const checkCode = (code: string) => {
    return axiosInstance.get(`/reg-codes/${code}/check`)
}
