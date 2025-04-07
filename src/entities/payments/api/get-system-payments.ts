import { axiosInstance } from '@/kernel/axios-instance'
import { PaginationResponse } from '@/kernel/axios-instance'
import { SystemBalanceType } from '@/entities/balance'
import { formatQueryParams } from '@/shared/lib/formatQueryParams'
import { SystemPayment } from '../model/domain'

export const getSystemPayments = (
    params: Params,
): Promise<PaginationResponse<SystemPayment>> =>
    axiosInstance
        .get<
            PaginationResponse<SystemPayment>
        >('/payments/system-charge' + formatQueryParams(params))
        .then(res => res.data)

interface Params {
    page: number
    pageSize: number
    balanceName: SystemBalanceType
    startFrom?: number
    startTo?: number
    showFinished?: boolean
    sortDateDesc?: boolean
}
