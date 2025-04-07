import { TicketStatus } from '@/shared/ui/ticket-status-tag'

export interface CharityTicket {
    id: string
    creatorId: string
    creatorName: string
    status: TicketStatus
    title: string
    description: string
    amountInUsd: number
    createdAtUtc: number
    modifiedAtUtc: number | null
    inProgressByUserId: string | null
    inProgressByUserName: string | null
    finishedByUserId: string | null
    finishedByUserName: string | null
}
