import { axiosInstance } from '@/kernel/axios-instance'
import {
    BankCardCurrency,
    CryptoCurrencyWithBlockchain, Details,
    PaymentDetailType,
} from '../model/domain'

export const createPaymentDetail = <T extends PaymentDetailType>(
    type: T,
    {
        name,
        currency,
        details,
    }: Details<T>,
): Promise<{ id: string }> => {
    const dto: CreatePaymentRequestBody = {
        type,
        name,
        currency,
        details: Object.entries(details)
            .map(([key, value]) => `${key}:${value}`)
            .join(';'),
    }

    return axiosInstance
        .post<{ id: string }>('/payment-details', dto)
        .then(res => res.data)
}

interface CreatePaymentRequestBody {
    details: string // "Number:1234567890123456;Name:John Doe;Country:Russia"
    name: string
    currency: BankCardCurrency | CryptoCurrencyWithBlockchain
    type: PaymentDetailType
}
