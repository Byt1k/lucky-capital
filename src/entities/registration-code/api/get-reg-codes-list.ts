import { axiosInstance, PaginationResponse } from '@/kernel/axios-instance'
import { RegistrationCode } from '../model/domain'
import { formatQueryParams } from '@/shared/lib/formatQueryParams'

export const getRegCodesList = (params: {
    page: number
    pageSize: number
}): Promise<PaginationResponse<RegistrationCode>> =>
    axiosInstance
        .get<
            PaginationResponse<RegistrationCode>
        >('/reg-codes' + formatQueryParams(params))
        .then(res => res.data)
