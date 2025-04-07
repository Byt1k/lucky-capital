import { axiosInstance } from '@/kernel/axios-instance'
import { Payment } from '../model/domain'

export const getLastActivePayment = (): Promise<Payment> =>
    axiosInstance.get<Payment>('/payments/last-active').then(res => res.data)
