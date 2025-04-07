import { axiosInstance } from '@/kernel/axios-instance'
import { SystemTransactionType } from '../model/domain'

export const createSystemTransaction = (
    dto?: CreateSystemTransactionDto,
): Promise<{ id: string }> =>
    axiosInstance
        .post<{ id: string }>('/system-transactions', dto)
        .then(res => res.data)

interface CreateSystemTransactionDto {
    type: SystemTransactionType
    amountInUsd: number
    createdAtUtc: number
    description: string
}
