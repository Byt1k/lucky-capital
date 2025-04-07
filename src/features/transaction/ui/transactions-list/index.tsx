import React, { SetStateAction, useMemo } from 'react'
import {
    TransactionsHistoryTable,
    Transaction,
    transactionTypesList,
} from '@/entities/transaction'
import InputRangeDateTime, {
    RangeDateTimeValue,
} from '@/shared/ui/datepicker/input-range-datetime'
import s from './index.module.scss'
import MultiplySelect, {
    SelectOptionType,
} from '@/shared/ui/select/multiply-select'
import { useTranslation } from '@/shared/lib/translations'
import { PaginationRequestData } from '@/shared/lib/pagination-request'
import ModuleLayout from '@/shared/ui/module-layout'
import Pagination, { RowsCountSelect } from '@/shared/ui/pagination'
import { useCurrentUser } from '@/entities/user'

export const TransactionsList: React.FC<Props> = React.memo(
    ({
        title,
        selectedDate,
        setSelectedDate,
        selectedTypes,
        setSelectedTypes,
        data: {
            list,
            isPending,
            total,
            pageSize,
            setPageSize,
            currentPage,
            setCurrentPage,
        },
    }) => {
        const { t } = useTranslation()
        const { user: currentUser } = useCurrentUser()

        const transactionTypesOptions = useMemo(
            (): SelectOptionType[] =>
                transactionTypesList.map(item => ({
                    value: item,
                    label: t(`transaction-types.${item}`),
                })),
            [t],
        )

        return (
            <ModuleLayout className={s.transactions}>
                {title && <h3>{title}</h3>}
                <div className={s.filter}>
                    <InputRangeDateTime
                        value={selectedDate}
                        onChange={setSelectedDate}
                    />
                    <MultiplySelect
                        options={transactionTypesOptions}
                        selected={selectedTypes}
                        onChange={setSelectedTypes}
                        className={s.select}
                        placeholder={t('transactions.transaction-type')}
                        allowClear
                    />
                </div>
                <TransactionsHistoryTable
                    data={list}
                    isPending={isPending}
                    showCreator={currentUser.role !== 'lc-user'}
                />
                <div className={s.pagination}>
                    <RowsCountSelect value={pageSize} onChange={setPageSize} />
                    <Pagination
                        current={currentPage}
                        onChange={setCurrentPage}
                        pageSize={pageSize}
                        total={total}
                    />
                </div>
            </ModuleLayout>
        )
    },
)

interface Props {
    title?: string
    selectedDate: RangeDateTimeValue
    setSelectedDate: React.Dispatch<SetStateAction<RangeDateTimeValue>>
    selectedTypes: SelectOptionType[]
    setSelectedTypes: React.Dispatch<SetStateAction<SelectOptionType[]>>
    data: PaginationRequestData<Transaction>
}
