import { axiosInstance } from '@/kernel/axios-instance'
import { z } from 'zod'

export const updateSystemPayment = (id: string, dto: UpdateSystemPaymentDto) =>
    axiosInstance
        .put(`/payments/system-charge/${id}`, dto)
        .then(res => res.data)

interface UpdateSystemPaymentDto {
    percents: number
}

export const percentsValidationSchema = z.number().gt(-100).lt(100)
