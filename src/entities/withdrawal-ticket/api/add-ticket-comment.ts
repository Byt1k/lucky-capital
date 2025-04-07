import { axiosInstance } from '@/kernel/axios-instance'

export const addTicketComment = (ticketId: string, comment: string) =>
    axiosInstance.post(`/withdraw-tickets/${ticketId}/comments`, { comment })
