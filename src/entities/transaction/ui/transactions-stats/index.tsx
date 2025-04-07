import React, { useEffect, useMemo, useState } from 'react'
import ModuleLayout from '@/shared/ui/module-layout'
import { useTranslation } from '@/shared/lib/translations'
import Table, { TableColumns } from '@/shared/ui/table'
import {
    getTransactionStats,
    TransactionStats,
} from '../../api/get-transactions-stats'
import {
    getSystemTransactionStats,
    SystemTransactionStats,
} from '../../api/get-system-transactions-stats'

type TotalTransactionsStats = Array<{ title: string; amount: string }>

export const TransactionsStats = React.memo(() => {
    const { t } = useTranslation()

    const columns = useMemo(
        (): TableColumns<TotalTransactionsStats[number]> => [
            {
                name: t('common.title'),
                key: 'title',
                dataIndex: 'title',
                mobileTitleHidden: true,
            },
            {
                name: t('balances.balance'),
                key: 'amount',
                dataIndex: 'amount',
                mobileTitleHidden: true,
            },
        ],
        [t],
    )

    const totalStats: TotalTransactionsStats = []

    const [transactionStats, setTransactionStats] =
        useState<TransactionStats | null>(null)
    const [systemTransactionStats, setSystemTransactionStats] =
        useState<SystemTransactionStats | null>(null)

    useEffect(() => {
        getTransactionStats()
            .then(res => setTransactionStats(res))
            .catch(() => setTransactionStats(null))

        getSystemTransactionStats()
            .then(res => setSystemTransactionStats(res))
            .catch(() => setSystemTransactionStats(null))
    }, [])

    if (transactionStats) {
        const { totalProDeposits, totalClassicDeposits, totalWithdraws } =
            transactionStats
        totalStats.push({
            title: `${t('balances.amount-balances')} Pro`,
            amount: `$ ${totalProDeposits.toMoney()}`,
        })
        totalStats.push({
            title: `${t('balances.amount-balances')} Classic`,
            amount: `$ ${totalClassicDeposits.toMoney()}`,
        })
        totalStats.push({
            title: t('transactions.amount-withdraws'),
            amount: `$ ${totalWithdraws.toMoney()}`,
        })
    }

    if (systemTransactionStats) {
        const { totalCharityDonations, totalOwnerWithdrawals } =
            systemTransactionStats
        totalStats.push({
            title: t('transactions.amount-charity'),
            amount: `$ ${totalCharityDonations.toMoney()}`,
        })
        totalStats.push({
            title: t('transactions.amount-owner'),
            amount: `$ ${totalOwnerWithdrawals.toMoney()}`,
        })
    }

    return (
        <ModuleLayout>
            <h3>{t('transactions.transactions-stats')}</h3>
            <Table<TotalTransactionsStats[number]>
                columns={columns}
                data={totalStats}
            />
        </ModuleLayout>
    )
})
