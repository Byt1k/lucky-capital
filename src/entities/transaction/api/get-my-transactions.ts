import { axiosInstance, PaginationResponse } from '@/kernel/axios-instance'
import { Transaction, TransactionType } from '../model/domain'
import { formatQueryParams } from '@/shared/lib/formatQueryParams'

export const getMyTransactions = (
    params: GetMyTransactionsParams,
): Promise<PaginationResponse<Transaction>> =>
    axiosInstance
        .get<
            PaginationResponse<Transaction>
        >('/transactions' + formatQueryParams(params))
        .then(res => res.data)

interface GetMyTransactionsParams {
    page: number
    pageSize: number
    from?: number
    to?: number
    transactionTypes: TransactionType[]
}
