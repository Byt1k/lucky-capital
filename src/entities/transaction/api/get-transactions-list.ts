import { axiosInstance, PaginationResponse } from '@/kernel/axios-instance'
import { Transaction, TransactionType } from '../model/domain'
import { formatQueryParams } from '@/shared/lib/formatQueryParams'

export const getTransactionsList = (
    params: GetTransactionsParams,
): Promise<PaginationResponse<Transaction>> =>
    axiosInstance
        .get<
            PaginationResponse<Transaction>
        >('/transactions/all' + formatQueryParams(params))
        .then(res => res.data)

interface GetTransactionsParams {
    page: number
    pageSize: number
    from?: number
    to?: number
    transactionTypes: TransactionType[]
}
