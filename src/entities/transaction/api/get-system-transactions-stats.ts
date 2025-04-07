import { axiosInstance } from '@/kernel/axios-instance'

export const getSystemTransactionStats = (): Promise<SystemTransactionStats> =>
    axiosInstance
        .get<SystemTransactionStats>('/system-transactions/stats')
        .then(res => res.data)

export interface SystemTransactionStats {
    totalCharityDonations: number
    totalOwnerWithdrawals: number
}
