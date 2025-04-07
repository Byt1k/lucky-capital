import { axiosInstance, PaginationResponse } from '@/kernel/axios-instance'
import { CharityTicket } from '../model/domain'
import { formatQueryParams } from '@/shared/lib/formatQueryParams'
import { TicketStatus } from '@/shared/ui/ticket-status-tag'

export const getAllCharityTickets = (params: Params) =>
    axiosInstance
        .get<
            PaginationResponse<CharityTicket>
        >(`/charity-requests/all` + formatQueryParams(params))
        .then(res => res.data)

interface Params {
    page: number
    pageSize: number
    from?: number
    to?: number
    status?: TicketStatus
}
