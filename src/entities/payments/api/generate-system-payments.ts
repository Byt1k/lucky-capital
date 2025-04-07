import { axiosInstance } from '@/kernel/axios-instance'
import { SystemBalanceType } from '@/entities/balance'

export const generateSystemPayment = (dto: GenerateSystemPaymentDto) =>
    axiosInstance
        .post('/payments/system-charge/generate', dto)
        .then(res => res.data)

interface GenerateSystemPaymentDto {
    balanceName: SystemBalanceType
    percentsFrom: number
    percentsTo: number
    sumOfPercents: number
    dateFromUtc: number
    dateToUtc: number
    timeFromUtc: number
    timeToUtc: number
}
