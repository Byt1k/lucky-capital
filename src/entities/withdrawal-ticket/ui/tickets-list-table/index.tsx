import React, { useMemo } from 'react'
import { useTranslation } from '@/shared/lib/translations'
import s from './index.module.scss'
import { Link } from 'react-router-dom'
import Table, { TableColumns } from '@/shared/ui/table'
import TableLink from '@/shared/ui/table/table-link'
import { WithdrawTicketsListItem } from '../../model/domain'
import { ticksToDate } from '@/shared/lib/datetime-converter'
import { routes } from '@/kernel/routes'
import { TicketStatusTag } from '@/shared/ui/ticket-status-tag'
import { useCurrentUser } from '@/entities/user'
import Pagination, { RowsCountSelect } from '@/shared/ui/pagination'
import { PaginationRequestData } from '@/shared/lib/pagination-request'

export const TicketsListTable: React.FC<Props> = React.memo(
    ({
        data: {
            list,
            total,
            pageSize,
            setPageSize,
            currentPage,
            setCurrentPage,
            isPending,
        },
    }) => {
        const { t } = useTranslation()
        const {
            user: { role },
        } = useCurrentUser()

        const columns = useMemo(
            (): TableColumns<WithdrawTicketsListItem> => [
                {
                    name: '#',
                    key: 'number',
                    render: (_, i) => i + 1,
                    className: s.numberColumn,
                },
                {
                    name: t('common.id'),
                    key: 'id',
                    dataIndex: 'id',
                },
                {
                    name: t('common.description'),
                    key: 'description',
                    mobileTitleHidden: true,
                    className: s.descriptionColumn,
                    render: ticket => (
                        <div className={s.description}>
                            <p>
                                {t('withdrawals.from-balance', {
                                    balance: ticket.withdrawFrom,
                                })}
                            </p>
                            {role === 'lc-user' ? (
                                <span>$ {ticket.amountInUsd.toMoney()}</span>
                            ) : (
                                <>
                                    <span>
                                        {t('withdrawals.user-withdraw-amount', {
                                            amount: ticket.amountInUsd.toString(),
                                        })}
                                    </span>
                                    <Link
                                        to={routes.admin.accountsItem({
                                            id: ticket.creatorId,
                                        })}
                                    >
                                        {ticket.creatorName}
                                    </Link>
                                </>
                            )}
                        </div>
                    ),
                },
                {
                    name: t('common.creating-date'),
                    key: 'date',
                    className: s.dateColumn,
                    render: ticket =>
                        ticksToDate(ticket.createdAt, 'datetime'),
                },
                {
                    name: t('common.status'),
                    key: 'status',
                    mobileTitleHidden: true,
                    className: s.statusColumn,
                    render: ticket => (
                        <TicketStatusTag status={ticket.status} />
                    ),
                },
                {
                    key: 'actions',
                    className: s.linkColumn,
                    render: ticket => (
                        <TableLink
                            to={routes[
                                role === 'lc-user' ? 'user' : 'admin'
                            ].withdrawalsItem({ id: ticket.id })}
                        />
                    ),
                },
            ],
            [t],
        )

        return (
            <>
                <Table<WithdrawTicketsListItem>
                    columns={columns}
                    data={list}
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
            </>
        )
    },
)

interface Props {
    data: PaginationRequestData<WithdrawTicketsListItem>
}
