export interface Transaction {
    id: string
    type: TransactionType
    amountInUsd: number
    accountId: string
    createdById: string | null
    createdByName: string | null
    createdAtUtc: number
}

export const transactionTypesList = [
    'DepositClassic',
    'DepositPro',
    'WithdrawFromIncome',
    'WithdrawFromClassic',
    'WithdrawFromProfit',
    'WithdrawFromReferral',
    'IncomePro',
    'IncomeClassic',
    'IncomeReferral',
    'IncomeFromNewLevelReached',
    'TransferBetweenBalancesFromIncomeToClassic',
    'TransferBetweenBalancesFromClassicToPro',
    'TransferBetweenBalancesFromReferralToPro',
    'TransferBetweenBalancesFromProfitToPro',
    'TransferBetweenBalancesFromIncomeToPro',
] as const

export type TransactionType = (typeof transactionTypesList)[number]

export interface SystemTransaction {
    id: string
    type: SystemTransactionType
    amountInUsd: number
    createdById: string
    createdByName: string
    createdAtUtc: number
    description: string
}

export type SystemTransactionType = 'OwnerWithdrawal' | 'CharityDonation'
