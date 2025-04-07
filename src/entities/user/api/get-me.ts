import { axiosInstance } from '@/kernel/axios-instance'
import { UserEntity } from '../model/domain'

export const getMe = (): Promise<UserEntity> =>
    axiosInstance.get<UserEntity>('/accounts/me').then(res => res.data)
