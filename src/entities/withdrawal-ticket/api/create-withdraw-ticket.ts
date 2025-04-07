import { axiosInstance } from '@/kernel/axios-instance'
import {
    BankCardCurrency,
    CryptoCurrencyWithBlockchain,
    PaymentDetailType,
} from '@/entities/payment-detail'
import { BalanceType } from '@/entities/balance'

export const createWithdrawTicket = (dto: CreateWithdrawDto) => {
    return axiosInstance
        .post<{ id: string }>('/withdraw-tickets', dto)
        .then(res => res.data)
}

interface CreateWithdrawDto {
    withdrawMethod: PaymentDetailType
    withdrawFromBalance: BalanceType // Capitalize
    amountInUsd: number
    withdrawToDetails: string
    withdrawCurrency: CryptoCurrencyWithBlockchain | BankCardCurrency
}
