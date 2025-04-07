import { axiosInstance } from '@/kernel/axios-instance'

export const getBalancesStats = (): Promise<BalancesStats> =>
    axiosInstance.get<BalancesStats>('/balances/stats').then(res => res.data)

export interface BalancesStats {
    totalOnPro: number
    totalOnProfit: number
    totalOnClassic: number
    totalOnIncome: number
    totalOnReferral: number
}
