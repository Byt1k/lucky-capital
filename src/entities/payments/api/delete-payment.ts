import { axiosInstance } from '@/kernel/axios-instance'

export const deletePayment = (id: string) =>
    axiosInstance.delete(`/payments/${id}`).then(res => res.data)

