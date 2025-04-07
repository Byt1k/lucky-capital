import {
    PaymentDetailType,
    BankCardCurrency,
    CryptoCurrencyWithBlockchain,
} from '@/entities/payment-detail'
import { TicketStatus } from '@/shared/ui/ticket-status-tag'

export interface WithdrawTicketsListItem {
    id: string
    creatorId: string
    creatorName: string
    status: TicketStatus
    withdrawFrom: string
    withdrawMethod: string
    amountInUsd: number
    createdAt: number
    updatedAt: number | null
    inProgressByUserId: string | null
    inProgressByUserName: string
    finishedByUserId: string | null
    finishedByUserName: string
}

export interface WithdrawTicket {
    id: string
    creatorId: string
    creatorName: string
    createdAtUtc: number
    modifiedAtUtc: number
    withdrawFrom: string
    withdrawToName: string
    amountInUsd: number
    withdrawMethod: PaymentDetailType
    withdrawToDetails: string
    withdrawCurrency: BankCardCurrency | CryptoCurrencyWithBlockchain
    status: TicketStatus
    inProgressByUserId: string | null
    inProgressByUserName: string | null
    finishedByUserId: string | null
    finishedByUserName: string | null
    comments: WithdrawTicketComment[]
}

export interface WithdrawTicketComment {
    id: string
    content: string
    commentatorId: string
    commentatorName: string
    createdAtUtc: number
}
