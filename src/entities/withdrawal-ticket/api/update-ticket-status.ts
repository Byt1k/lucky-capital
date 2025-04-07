import { TicketStatus } from '@/shared/ui/ticket-status-tag'
import { axiosInstance } from '@/kernel/axios-instance'

export const updateWithdrawTicketStatus = (
    ticketId: string,
    status: TicketStatus,
): Promise<void> =>
    axiosInstance.put(`/withdraw-tickets/${ticketId}/status`, { status })
