import { axiosInstance } from '@/kernel/axios-instance'

export const manualDepositMoney = (
    userId: string,
    dto: ManualDepositMoneyDto,
) => axiosInstance.post(`/balances/${userId}/deposit`, dto)

export interface ManualDepositMoneyDto {
    toBalance: 'Classic' | 'Pro'
    amountInUsd: number
}
