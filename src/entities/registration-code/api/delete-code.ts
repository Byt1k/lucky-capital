import { axiosInstance } from '@/kernel/axios-instance'

export const deleteRegisterCode = (id: string) =>
    axiosInstance.delete(`/reg-codes/${id}`)
