import React, { useEffect, useMemo, useState } from 'react'
import { useTranslation } from '@/shared/lib/translations'
import s from './index.module.scss'
import { BalancesStats, SystemBalanceType } from '@/entities/balance'
import { TransactionsStats } from '@/entities/transaction'
import { SelectOptionType } from '@/shared/ui/select/select'
import { usePaginationRequest } from '@/shared/lib/pagination-request'
import {
    PaymentHistory,
    PaymentRemuneration,
    getSystemPayments,
    useSystemPaymentsEmitter,
} from '@/entities/payments'
import { useCurrentUser } from '@/entities/user'

const balances: SystemBalanceType[] = ['Income', 'Profit']

export const PaymentsModule = React.memo(() => {
    const { t } = useTranslation()
    const { user } = useCurrentUser()

    const balancesOptions = useMemo(
        (): SelectOptionType[] =>
            balances.map(item => ({
                value: item,
                label: item,
            })),
        [t],
    )

    const [balanceName, setBalanceName] = useState<SystemBalanceType>('Income')

    const data = usePaginationRequest(getSystemPayments, {
        params: {
            balanceName,
            showFinished: true,
            sortDateDesc: true,
        },
    })

    const [needRefresh, setNeedRefresh] = useState<SystemBalanceType | null>(
        null,
    )
    useSystemPaymentsEmitter(setNeedRefresh)

    useEffect(() => {
        if (needRefresh === balanceName) {
            data.updateList()
            setNeedRefresh(null)
        }
    }, [needRefresh])

    return (
        <section className={s.payments}>
            <h1>{t('payments.disbursements')}</h1>
            <div className={s.grid}>
                <BalancesStats />
                <TransactionsStats />

                {user.role !== 'lc-accountant' && (
                    <PaymentRemuneration balancesOptions={balancesOptions} />
                )}

                <PaymentHistory
                    balancesOptions={balancesOptions}
                    selectedBalanceName={balanceName}
                    setSelectedBalanceName={setBalanceName}
                    data={data}
                />
            </div>
        </section>
    )
})
