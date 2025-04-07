import { axiosInstance, PaginationResponse } from '@/kernel/axios-instance'
import { UserByList, UserEntity, UserRole } from '../model/domain'
import { formatQueryParams } from '@/shared/lib/formatQueryParams'

export const getAccountsItem = (id: string): Promise<UserEntity> =>
    axiosInstance.get<UserEntity>(`/accounts/${id}`).then(res => res.data)
