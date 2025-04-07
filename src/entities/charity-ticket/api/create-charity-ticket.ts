import { axiosInstance } from '@/kernel/axios-instance'

export const createCharityTicket = (
    dto: CreateCharityTicketDto,
): Promise<{ id: string }> => {
    return axiosInstance
        .post<{ id: string }>('/charity-requests', dto)
        .then(res => res.data)
}

interface CreateCharityTicketDto {
    title: string
    description: string
    requestedAmountInUsd: number
}
