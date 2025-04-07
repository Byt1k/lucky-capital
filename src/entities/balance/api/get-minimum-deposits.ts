import { axiosInstance } from '@/kernel/axios-instance'

export const getMinimumDeposits = (): Promise<MinDeposits> =>
    axiosInstance
        .get<MinDeposits>('/balances/min-deposits')
        .then(res => res.data)

export interface MinDeposits {
    minimumClassicDeposit: number
    minimumProDeposit: number
}
