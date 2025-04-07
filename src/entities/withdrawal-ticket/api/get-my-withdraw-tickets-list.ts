import { axiosInstance, PaginationResponse } from '@/kernel/axios-instance'
import { WithdrawTicketsListItem } from '../model/domain'
import { formatQueryParams } from '@/shared/lib/formatQueryParams'

export const getMyWithdrawTicketsList = (params: Params) =>
    axiosInstance
        .get<
            PaginationResponse<WithdrawTicketsListItem>
        >(`/withdraw-tickets/` + formatQueryParams(params))
        .then(res => res.data)

interface Params {
    page: number
    pageSize: number
}
