import { axiosInstance, PaginationResponse } from '@/kernel/axios-instance'
import { RegistrationCode } from '../model/domain'
import { formatQueryParams } from '@/shared/lib/formatQueryParams'

export const getMyRegCodes = (params: {
    page: number
    pageSize: number
}): Promise<RegistrationCode[]> =>
    axiosInstance
        .get<
            PaginationResponse<RegistrationCode>
        >('/reg-codes/me' + formatQueryParams(params))
        .then(res => res.data.data)
