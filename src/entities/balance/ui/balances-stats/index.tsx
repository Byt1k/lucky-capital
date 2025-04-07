import React, { useEffect, useState } from 'react'
import ModuleLayout from '@/shared/ui/module-layout'
import { useTranslation } from '@/shared/lib/translations'
import {
    getBalancesStats,
    BalancesStats as BalancesStatsType,
} from '../../api/get-balances-stats'
import AssociationList, {
    AssociationListType,
} from '@/shared/ui/association-list'
import Preloader from '@/shared/ui/preloader'

export const BalancesStats = React.memo(() => {
    const { t } = useTranslation()
    const [isPending, setIsPending] = useState(true)
    const [balancesStats, setBalancesStats] = useState<BalancesStatsType>()

    useEffect(() => {
        getBalancesStats()
            .then(res => setBalancesStats(res))
            .catch(() => setBalancesStats(undefined))
            .finally(() => setIsPending(false))
    }, [])

    if (isPending) {
        return <Preloader />
    }

    if (!balancesStats) return null

    const {
        totalOnPro,
        totalOnProfit,
        totalOnClassic,
        totalOnIncome,
        totalOnReferral,
    } = balancesStats

    const getBalanceItems = (
        deposits?: number,
        income?: number,
    ): AssociationListType<'payments'> => ({
        'payments.amount-deposits':
            deposits !== undefined
                ? `$ ${deposits.toMoney().toLocaleString()}`
                : undefined,
        'payments.amount-income':
            income !== undefined ? `$ ${income.toMoney().toLocaleString()}` : undefined,
    })

    return (
        <ModuleLayout>
            <h3>{`Pro ${t('balances.balances')}`} </h3>
            <AssociationList
                items={getBalanceItems(totalOnPro, totalOnProfit)}
            />

            <h3>{`Classic ${t('balances.balances')}`} </h3>
            <AssociationList
                items={getBalanceItems(totalOnClassic, totalOnIncome)}
            />

            <h3>{`${t('balances.referral')}`} </h3>
            <AssociationList
                items={getBalanceItems(undefined, totalOnReferral)}
            />
        </ModuleLayout>
    )
})
