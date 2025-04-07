import { axiosInstance, PaginationResponse } from '@/kernel/axios-instance'
import { ReferralUser, UserRole } from '../model/domain'
import { formatQueryParams } from '@/shared/lib/formatQueryParams'

export const getMyReferralsList = (
    params?: Params,
): Promise<PaginationResponse<ReferralUser>> =>
    axiosInstance
        .get<
            PaginationResponse<ReferralUser>
        >('/accounts/me/referrals' + formatQueryParams(params))
        .then(res => res.data)

interface Params {
    page: number
    pageSize: number
    searchTerm?: string
    isDisabled?: boolean
    role?: UserRole
}
