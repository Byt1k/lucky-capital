import { axiosInstance, PaginationResponse } from '@/kernel/axios-instance'
import { ReferralUser, UserRole } from '../model/domain'
import { formatQueryParams } from '@/shared/lib/formatQueryParams'

export const getAccountReferralsList = ({
    accountId,
    ...params
}: Params): Promise<PaginationResponse<ReferralUser>> =>
    axiosInstance
        .get<
            PaginationResponse<ReferralUser>
        >(`/accounts/${accountId}/referrals` + formatQueryParams(params))
        .then(res => res.data)

interface Params {
    accountId: string
    page: number
    pageSize: number
    searchTerm?: string
    isDisabled?: boolean
    role?: UserRole
}
