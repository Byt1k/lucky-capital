import { axiosInstance } from '@/kernel/axios-instance'
import { PaymentDetail } from '../model/domain'
import { formatQueryParams } from '@/shared/lib/formatQueryParams'

export const getPaymentDetailsList = (params?: {
    page?: number
    pageSize?: number
}) =>
    axiosInstance
        .get<{
            data: PaymentDetail[]
        }>('/payment-details' + formatQueryParams(params))
        .then(res => res.data.data)
