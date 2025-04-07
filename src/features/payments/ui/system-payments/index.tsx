import React, { useEffect, useState } from 'react'
import { useTranslation } from '@/shared/lib/translations'
import s from './index.module.scss'
import { usePaginationRequest } from '@/shared/lib/pagination-request'
import { Link } from 'react-router-dom'
import { routes } from '@/kernel/routes'
import Button from '@/shared/ui/button'
import { svgIcons } from '@/shared/lib/svgIcons'
import {
    SystemPaymentsModule,
    getSystemPayments,
    useSystemPaymentsEmitter,
} from '@/entities/payments'
import { RangeDateTimeValue } from '@/shared/ui/datepicker/input-range-datetime'
import { dateToTicksUTC, getStartOfDay } from '@/shared/lib/datetime-converter'
import { SystemBalanceType } from '@/entities/balance'
import { useCurrentUser } from '@/entities/user'

export const SystemPayments = React.memo(() => {
    const { t } = useTranslation()
    const { user } = useCurrentUser()

    const [needRefresh, setNeedRefresh] = useState<SystemBalanceType | null>(
        null,
    )
    useSystemPaymentsEmitter(setNeedRefresh)

    const [profitDateFilter, setProfitDateFilter] =
        useState<RangeDateTimeValue>({
            startDate: getStartOfDay().toString(),
            endDate: null,
        })
    const [incomeDateFilter, setIncomeDateFilter] =
        useState<RangeDateTimeValue>({
            startDate: getStartOfDay().toString(),
            endDate: null,
        })

    const profitData = usePaginationRequest(getSystemPayments, {
        params: {
            balanceName: 'Profit',
            startFrom: dateToTicksUTC(profitDateFilter.startDate),
            startTo: dateToTicksUTC(profitDateFilter.endDate, { inclusive: true }),
            sortDateDesc: false,
        },
    })
    const incomeData = usePaginationRequest(getSystemPayments, {
        params: {
            balanceName: 'Income',
            startFrom: dateToTicksUTC(incomeDateFilter.startDate),
            startTo: dateToTicksUTC(incomeDateFilter.endDate, { inclusive: true }),
            sortDateDesc: false,
        },
    })

    useEffect(() => {
        if (needRefresh) {
            if (needRefresh === 'Income') {
                incomeData.updateList()
            }

            if (needRefresh === 'Profit') {
                profitData.updateList()
            }

            setNeedRefresh(null)
        }
    }, [needRefresh])

    return (
        <section className={s.systemPayments}>
            <div className={s.head}>
                <h1>{t('payments.auto-payments')}</h1>

                {user.role !== 'lc-accountant' && (
                    <Link to={routes.admin.generateSystemPayment()}>
                        <Button asChild>
                            {svgIcons.plus}
                            {t('payments.create-payment-plan')}
                        </Button>
                    </Link>
                )}
            </div>
            <div className={s.grid}>
                <SystemPaymentsModule
                    balanceName="Profit"
                    selectedDate={profitDateFilter}
                    setSelectedDate={setProfitDateFilter}
                    data={profitData}
                />
                <SystemPaymentsModule
                    balanceName="Income"
                    selectedDate={incomeDateFilter}
                    setSelectedDate={setIncomeDateFilter}
                    data={incomeData}
                />
            </div>
        </section>
    )
})
