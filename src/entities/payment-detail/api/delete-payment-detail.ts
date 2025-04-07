import { axiosInstance } from '@/kernel/axios-instance'
import {
    BankCardCurrency,
    CryptoCurrencyWithBlockchain,
    PaymentDetailType,
} from '../model/domain'

export const deletePaymentDetails = (id: string): Promise<void> => {
    return axiosInstance.delete(`/payment-details/${id}`).then(res => res.data)
}
