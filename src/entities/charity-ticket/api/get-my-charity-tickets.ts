import { axiosInstance, PaginationResponse } from '@/kernel/axios-instance'
import { CharityTicket } from '../model/domain'
import { formatQueryParams } from '@/shared/lib/formatQueryParams'

export const getMyCharityTickets = (
    params: Params,
): Promise<PaginationResponse<CharityTicket>> =>
    axiosInstance
        .get<
            PaginationResponse<CharityTicket>
        >('/charity-requests/' + formatQueryParams(params))
        .then(res => res.data)

interface Params {
    page: number
    pageSize: number
}
