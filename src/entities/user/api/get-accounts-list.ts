import { axiosInstance, PaginationResponse } from '@/kernel/axios-instance'
import { UserByList, UserRole } from '../model/domain'
import { formatQueryParams } from '@/shared/lib/formatQueryParams'

export const getAccountsList = (
    params?: Params,
): Promise<PaginationResponse<UserByList>> =>
    axiosInstance
        .get<
            PaginationResponse<UserByList>
        >('/accounts' + formatQueryParams(params))
        .then(res => res.data)

interface Params {
    page: number
    pageSize: number
    searchTerm?: string
    isDisabled?: boolean
    role?: UserRole
}
