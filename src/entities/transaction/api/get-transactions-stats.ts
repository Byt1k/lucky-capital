import { axiosInstance } from '@/kernel/axios-instance'

export const getTransactionStats = (): Promise<TransactionStats> =>
    axiosInstance
        .get<TransactionStats>('/transactions/stats')
        .then(res => res.data)

export interface TransactionStats {
    totalClassicDeposits: number
    totalProDeposits: number
    totalWithdraws: number
}
