import { axiosInstance } from '@/kernel/axios-instance'
import { TicketStatus } from '@/shared/ui/ticket-status-tag'

export const updateCharityTicketStatus = (
    ticketId: string,
    status: TicketStatus,
): Promise<void> =>
    axiosInstance.put(`/charity-requests/${ticketId}/status`, { status })
