import React, { useState } from 'react'
import { useTranslation } from '@/shared/lib/translations'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { TransactionsList } from '@/features/transaction'
import { RangeDateTimeValue } from '@/shared/ui/datepicker/input-range-datetime'
import { TransactionType, getTransactionsList } from '@/entities/transaction'
import { usePaginationRequest } from '@/shared/lib/pagination-request'
import { dateToTicksUTC } from '@/shared/lib/datetime-converter'
import { SelectOptionType } from '@/shared/ui/select/multiply-select'
import { getPaymentsList, PaymentsList } from '@/entities/payments'
import { useDebounceValue } from '@/shared/lib/debounce-value'
import s from './index.module.scss'

const AdminTransactionsHistoryPage = () => {
    const { t } = useTranslation()

    const [transactionsDate, setTransactionsDate] =
        useState<RangeDateTimeValue>({
            startDate: null,
            endDate: null,
        })
    const [transactionTypes, setTransactionTypes] = useState<
        SelectOptionType[]
    >([])

    const transactions = usePaginationRequest(getTransactionsList, {
        params: {
            from: dateToTicksUTC(transactionsDate.startDate),
            to: dateToTicksUTC(transactionsDate.endDate, { inclusive: true }),
            transactionTypes: transactionTypes.map(
                opt => opt.value,
            ) as TransactionType[],
        },
    })

    const [paymentsDate, setPaymentsDate] = useState<RangeDateTimeValue>({
        startDate: null,
        endDate: null,
    })
    const {
        value: paymentsSearchTerm,
        setValue: setPaymentsSearchTerm,
        debounceValue: debouncePaymentsSearchTerm,
    } = useDebounceValue()

    const payments = usePaginationRequest(getPaymentsList, {
        params: {
            from: dateToTicksUTC(paymentsDate.startDate),
            to: dateToTicksUTC(paymentsDate.endDate, { inclusive: true }),
            searchTerm: debouncePaymentsSearchTerm,
        },
    })

    return (
        <>
            <Breadcrumbs
                items={[<span>{t('transactions.transactions')}</span>]}
            />
            <h1 className={s.title}>{t('transactions.history')}</h1>

            <TransactionsList
                title={t('transactions.transactions')}
                selectedDate={transactionsDate}
                setSelectedDate={setTransactionsDate}
                selectedTypes={transactionTypes}
                setSelectedTypes={setTransactionTypes}
                data={transactions}
            />

            <PaymentsList
                title={t('payments.payments')}
                date={paymentsDate}
                setDate={setPaymentsDate}
                searchTerm={paymentsSearchTerm}
                setSearchTerm={setPaymentsSearchTerm}
                data={payments}
            />
        </>
    )
}

export default AdminTransactionsHistoryPage
