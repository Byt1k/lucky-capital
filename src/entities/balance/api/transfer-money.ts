import { axiosInstance } from '@/kernel/axios-instance'
import { BalanceType } from '../model/domain'

export const transferMoney = (dto: TransferMoneyDto) =>
    axiosInstance.post(`/balances/transfer`, dto)

export interface TransferMoneyDto {
    from: BalanceType
    to: BalanceType
    amountInUsd: number
}
