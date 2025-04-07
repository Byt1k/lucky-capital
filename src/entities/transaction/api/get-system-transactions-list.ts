import { axiosInstance, PaginationResponse } from '@/kernel/axios-instance'
import { SystemTransaction } from '../model/domain'
import { formatQueryParams } from '@/shared/lib/formatQueryParams'

export const getSystemTransactionsList = (
    params?: Params,
): Promise<PaginationResponse<SystemTransaction>> =>
    axiosInstance
        .get<
            PaginationResponse<SystemTransaction>
        >('/system-transactions' + formatQueryParams(params))
        .then(res => res.data)

interface Params {
    page: number
    pageSize: number
    from?: number
    to?: number
}
