import { axiosInstance } from '@/kernel/axios-instance'
import { WithdrawTicket } from '../model/domain'

export const getWithdrawTicket = (id: string) =>
    axiosInstance
        .get<WithdrawTicket>(`/withdraw-tickets/${id}`)
        .then(res => res.data)
