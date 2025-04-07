import { axiosInstance } from '@/kernel/axios-instance'
import { CryptoCurrencyWithBlockchain } from '@/entities/payment-detail'
import { PaymentType } from '../model/domain'

export const createPaymentRecord = (
    dto: CreatePaymentRecordDto,
): Promise<{ id: string }> =>
    axiosInstance.post<{ id: string }>('/payments', dto).then(res => res.data)

interface CreatePaymentRecordDto {
    type: PaymentType
    amountToDeposit: number
    payCurrency: CryptoCurrencyWithBlockchain
}
