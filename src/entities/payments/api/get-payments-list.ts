import { axiosInstance } from '@/kernel/axios-instance'
import { PaginationResponse } from '@/kernel/axios-instance'
import { formatQueryParams } from '@/shared/lib/formatQueryParams'
import { PaymentByList } from '../model/domain'

export const getPaymentsList = (
    params: Params,
): Promise<PaginationResponse<PaymentByList>> =>
    axiosInstance
        .get<
            PaginationResponse<PaymentByList>
        >('/payments' + formatQueryParams(params))
        .then(res => res.data)

interface Params {
    page: number
    pageSize: number
    from?: number
    to?: number
    searchTerm?: string
}
