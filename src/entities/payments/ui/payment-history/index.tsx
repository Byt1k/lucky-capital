import React, { SetStateAction, useMemo } from 'react'
import ModuleLayout from '@/shared/ui/module-layout'
import { useTranslation } from '@/shared/lib/translations'
import { SystemPayment } from '../../model/domain'
import Table, { TableColumns } from '@/shared/ui/table'
import Pagination from '@/shared/ui/pagination'
import { SystemBalanceType } from '@/entities/balance'
import s from './index.module.scss'
import Select, { SelectOptionType } from '@/shared/ui/select/select'
import { PaginationRequestData } from '@/shared/lib/pagination-request'
import { ticksToDate } from '@/shared/lib/datetime-converter'

export const PaymentHistory: React.FC<Props> = ({
    balancesOptions,
    selectedBalanceName,
    setSelectedBalanceName,
    data: { list, total, currentPage, setCurrentPage, pageSize, isPending },
}) => {
    const { t } = useTranslation()

    const columns = useMemo(
        (): TableColumns<SystemPayment> => [
            {
                name: t('common.date'),
                key: 'date',
                render: payment => ticksToDate(payment.finishedAtUtc, 'datetime'),
                className: s.idColumn,
            },
            {
                name: t('balances.balance'),
                key: 'balance',
                dataIndex: 'balanceName',
            },
            {
                name: '%',
                key: 'percent',
                dataIndex: 'percents',
            },
        ],
        [t],
    )

    return (
        <ModuleLayout>
            <div className={s.head}>
                <h3>{t('payments.payment-history')}</h3>
                <Select
                    options={balancesOptions}
                    className="max-w-[200px]"
                    value={selectedBalanceName}
                    onChange={v =>
                        setSelectedBalanceName(v as SystemBalanceType)
                    }
                />
            </div>
            <Table<SystemPayment>
                columns={columns}
                data={list}
                loading={isPending}
            />
            <Pagination
                className="ml-auto"
                current={currentPage}
                onChange={setCurrentPage}
                pageSize={pageSize}
                total={total}
            />
        </ModuleLayout>
    )
}

interface Props {
    balancesOptions: SelectOptionType[]
    selectedBalanceName: SystemBalanceType
    setSelectedBalanceName: React.Dispatch<SetStateAction<SystemBalanceType>>
    data: PaginationRequestData<SystemPayment>
}
