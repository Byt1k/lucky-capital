import React, { useMemo } from 'react'
import { useTranslation } from '@/shared/lib/translations'
import Table, { TableColumns } from '@/shared/ui/table'
import { Transaction } from '../../model/domain'
import { Link } from 'react-router-dom'
import { routes } from '@/kernel/routes'
import s from './index.module.scss'
import { ticksToDate } from '@/shared/lib/datetime-converter'
import Button from '@/shared/ui/button'

export const TransactionsHistoryTable: React.FC<Props> = ({
    showCreator,
    data,
    isPending,
}) => {
    const { t } = useTranslation()

    const columns = useMemo(
        (): TableColumns<Transaction> => [
            {
                name: '#',
                key: 'number',
                render: (_, i) => i + 1,
                className: s.numberColumn,
            },
            {
                name: t('common.id'),
                key: 'id',
                className: s.idColumn,
                dataIndex: 'id',
            },
            {
                name: t('transactions.transaction-type'),
                key: 'type',
                className: s.typeColumn,
                render: ({ type }) => t(`transaction-types.${type}`),
            },
            {
                name: t('common.description'),
                key: 'description',
                className: s.descriptionColumn,
                mobileTitleHidden: true,
                render: transaction => (
                    <div className={s.description}>
                        <p>{`${t('transactions.transaction-amount')} $ ${transaction.amountInUsd.toMoney()}`}</p>
                        {transaction.createdById && showCreator && (
                            <span>
                                {t('transactions.transaction-creator')}
                                {': '}
                                <Link
                                    to={routes.admin.accountsItem({
                                        id: transaction.createdById,
                                    })}
                                >
                                    {transaction.createdByName}
                                </Link>
                            </span>
                        )}
                    </div>
                ),
            },
            {
                name: t('common.date') + ' (UTC+0)',
                key: 'date',
                className: s.dateColumn,
                render: ({ createdAtUtc }) =>
                    ticksToDate(createdAtUtc, 'datetime'),
            },
            // {
            //     key: 'actions',
            //     className: s.actionsColumn,
            //     render: () => (
            //         <Button variant="outlined" className="ml-auto">
            //             {t('transactions.download-check')}
            //         </Button>
            //     ),
            // },
        ],
        [t],
    )

    return (
        <Table<Transaction> data={data} columns={columns} loading={isPending} />
    )
}

interface Props {
    showCreator?: boolean
    data: Transaction[]
    isPending: boolean
}
