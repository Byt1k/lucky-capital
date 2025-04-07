import { axiosInstance } from '@/kernel/axios-instance'

export const getOpenWithdrawsTicketsCount = (): Promise<{ amount: number }> =>
    axiosInstance
        .get<{ amount: number }>(`/withdraw-tickets/count-open`)
        .then(res => res.data)
