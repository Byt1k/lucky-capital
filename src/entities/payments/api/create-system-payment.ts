import { axiosInstance } from '@/kernel/axios-instance'
import { SystemBalanceType } from '@/entities/balance'
import { z } from 'zod'

export const createSystemPayment = (dto: CreateSystemPaymentDto) =>
    axiosInstance
        .post<{ id: string }>('/payments/system-charge', dto)
        .then(res => res.data)

interface CreateSystemPaymentDto {
    balanceName: SystemBalanceType
    percents: number
}

export const percentsValidationSchema = z.number().min(-100).max(100)
