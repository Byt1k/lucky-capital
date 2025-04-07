import { axiosInstance, PaginationResponse } from '@/kernel/axios-instance'
import { WithdrawTicketsListItem } from '../model/domain'
import { formatQueryParams } from '@/shared/lib/formatQueryParams'
import { TicketStatus } from '@/shared/ui/ticket-status-tag'

export const getAllWithdrawTicketsList = (params: Params) =>
    axiosInstance
        .get<
            PaginationResponse<WithdrawTicketsListItem>
        >(`/withdraw-tickets/all` + formatQueryParams(params))
        .then(res => res.data)

interface Params {
    page: number
    pageSize: number
    from?: number
    to?: number
    status?: TicketStatus
}
