import { axiosInstance } from '@/kernel/axios-instance'
import { dateToTicksUTC } from '@/shared/lib/datetime-converter'

export const createRegisterCode = (dto: CreateRegisterCodeDto) => {
    const startDateAtUtc = dateToTicksUTC(new Date().toString())
    return axiosInstance.post('/reg-codes', { ...dto, startDateAtUtc })
}

interface CreateRegisterCodeDto {
    code: string
    endDateAtUtc?: number
}
