import { axiosInstance } from '@/kernel/axios-instance'

export const getOpenCharityTicketsCount = (): Promise<{ amount: number }> =>
    axiosInstance
        .get<{ amount: number }>(`/charity-requests/count-open`)
        .then(res => res.data)
