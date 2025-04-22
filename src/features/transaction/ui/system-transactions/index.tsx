import s from './index.module.scss'
import { useTranslation } from '@/shared/lib/translations'
import ModuleLayout from '@/shared/ui/module-layout'
import { Link } from 'react-router-dom'
import Button from '@/shared/ui/button'
import { svgIcons } from '@/shared/lib/svgIcons'
import { routes } from '@/kernel/routes'
import { usePaginationRequest } from '@/shared/lib/pagination-request'
import {
    getSystemTransactionsList,
    SystemTransaction,
} from '@/entities/transaction'
import Table, { TableColumns } from '@/shared/ui/table'
import { useMemo } from 'react'
import { ticksToDate } from '@/shared/lib/datetime-converter'
import Pagination from '@/shared/ui/pagination'
import { RowsCountSelect } from '@/shared/ui/pagination'

export const SystemTransactions = () => {
    const { t } = useTranslation()

    const {
        list: systemTransaction,
        isPending,
        currentPage,
        setCurrentPage,
        pageSize,
        setPageSize,
        total,
    } = usePaginationRequest(getSystemTransactionsList)

    const columns = useMemo(
        (): TableColumns<SystemTransaction> => [
            {
                name: '#',
                key: 'index',
                render: (_, i) => i + 1,
                className: s.numberColumn,
            },
            {
                name: t('common.id'),
                key: 'id',
                dataIndex: 'id',
            },
            {
                name: t('transactions.type-and-amount'),
                key: 'type-and-amount',
                mobileTitleHidden: true,
                render: transaction => (
                    <div className={s.descriptionColumn}>
                        <p>
                            {t(`system-transaction-types.${transaction.type}`)}
                        </p>
                        <span>$ {transaction.amountInUsd.toMoney()}</span>
                    </div>
                ),
            },
            {
                name: t('common.date') + ' (UTC+0)',
                key: 'date',
                render: transaction =>
                    ticksToDate(transaction.createdAtUtc, 'datetime'),
            },
            {
                name: t('common.creator'),
                key: 'creator',
                render: transaction => (
                    <Link
                        to={routes.admin.accountsItem({
                            id: transaction.createdById,
                        })}
                    >
                        {transaction.createdByName}
                    </Link>
                ),
            },
        ],
        [t],
    )

    return (
        <section className={s.systemTransactions}>
            <div className={s.head}>
                <h1>{t('transactions.system-transactions')}</h1>
                <Link to={routes.admin.createSystemTransaction()}>
                    <Button asChild>
                        {svgIcons.plus}
                        {t('common.create')}
                    </Button>
                </Link>
            </div>
            <ModuleLayout>
                <Table<SystemTransaction>
                    columns={columns}
                    data={systemTransaction}
                    loading={isPending}
                />
                <div className={s.pagination}>
                    <RowsCountSelect value={pageSize} onChange={setPageSize} />
                    <Pagination
                        current={currentPage}
                        onChange={setCurrentPage}
                        total={total}
                        pageSize={pageSize}
                    />
                </div>
            </ModuleLayout>
        </section>
    )
}
