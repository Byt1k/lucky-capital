import { SystemBalanceType } from '@/entities/balance'

export interface SystemPayment {
    id: string
    startedAtUtc: number
    finishedAtUtc: number | null
    balanceName: SystemBalanceType
    percents: number
    createdById: string
    createdByUserName: string
}

export const paymentTypes = ['DepositToClassic', 'DepositToPro'] as const
export type PaymentType = (typeof paymentTypes)[number]

export interface Payment {
    id: string
    type: PaymentType
    payAddress: string
    payAmount: number
    payCurrency: string
    paymentStatus: PaymentStatus
    priceAmount: number
    priceCurrency: string
    amountReceived: number
    createdAtUtc: number
    modifiedAtUtc: number
}

export interface PaymentByList extends Payment {
    paymentId: string
    status: PaymentStatus
    userId: string
    userName: string
}

export const paymentStatuses = [
    'Waiting',
    'Confirming',
    'Confirmed',
    'Sending',
    'PartiallyPaid',
    'Finished',
    'Failed',
    'Refunded',
    'Expired',
] as const
export type PaymentStatus = (typeof paymentStatuses)[number]
