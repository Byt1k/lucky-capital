import React, { useState } from 'react'
import { useTranslation } from '@/shared/lib/translations'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { TransactionsList } from '@/features/transaction'
import { getMyTransactions, TransactionType } from '@/entities/transaction'
import { RangeDateTimeValue } from '@/shared/ui/datepicker/input-range-datetime'
import { SelectOptionType } from '@/shared/ui/select/multiply-select'
import { usePaginationRequest } from '@/shared/lib/pagination-request'
import { dateToTicksUTC } from '@/shared/lib/datetime-converter'
import s from './index.module.scss'

const UserTransactionsHistoryPage = () => {
    const { t } = useTranslation()

    const [transactionsDate, setTransactionsDate] =
        useState<RangeDateTimeValue>({
            startDate: null,
            endDate: null,
        })
    const [transactionsTypes, setTransactionsTypes] = useState<
        SelectOptionType[]
    >([])

    const transactions = usePaginationRequest(getMyTransactions, {
        params: {
            from: dateToTicksUTC(transactionsDate.startDate),
            to: dateToTicksUTC(transactionsDate.endDate, { inclusive: true }),
            transactionTypes: transactionsTypes.map(
                opt => opt.value,
            ) as TransactionType[],
        },
    })

    return (
        <>
            <Breadcrumbs
                items={[<span>{t('transactions.transactions')}</span>]}
            />
            <h1 className={s.title}>{t('transactions.history')}</h1>

            <TransactionsList
                title={t('transactions.account-transactions')}
                selectedDate={transactionsDate}
                setSelectedDate={setTransactionsDate}
                selectedTypes={transactionsTypes}
                setSelectedTypes={setTransactionsTypes}
                data={transactions}
            />
        </>
    )
}

export default UserTransactionsHistoryPage
