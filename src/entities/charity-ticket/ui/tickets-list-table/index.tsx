import React, { useMemo } from 'react'
import { useTranslation } from '@/shared/lib/translations'
import s from './index.module.scss'
import Table, { TableColumns } from '@/shared/ui/table'
import { CharityTicket } from '../../model/domain'
import { ticksToDate } from '@/shared/lib/datetime-converter'
import { routes } from '@/kernel/routes'
import { TicketStatusTag } from '@/shared/ui/ticket-status-tag'
import { useCurrentUser } from '@/entities/user'
import ModuleLayout from '@/shared/ui/module-layout'
import Pagination, { RowsCountSelect } from '@/shared/ui/pagination'
import { PaginationRequestData } from '@/shared/lib/pagination-request'
import TableLink from '@/shared/ui/table/table-link'
import { trimText } from '@/shared/lib/trim-text'

export const CharityListTable: React.FC<Props> = React.memo(
    ({
        data: {
            list,
            isPending,
            currentPage,
            setCurrentPage,
            pageSize,
            setPageSize,
            total,
        },
    }) => {
        const { t } = useTranslation()
        const {
            user: { role },
        } = useCurrentUser()

        const columns = useMemo(
            (): TableColumns<CharityTicket> => [
                {
                    name: t('charity.about-problem'),
                    key: 'about',
                    mobileTitleHidden: true,
                    className: s.descriptionColumn,
                    render: ticket => (
                        <div className={s.description}>
                            <p>{ticket.title}</p>
                            <span>{trimText(ticket.description, 300)}</span>
                        </div>
                    ),
                },
                {
                    name: t('common.creating-date'),
                    key: 'date',
                    render: ticket =>
                        ticksToDate(ticket.createdAtUtc, 'datetime'),
                },
                {
                    name: t('common.amount'),
                    key: 'amount',
                    render: ticket => `$ ${ticket.amountInUsd.toMoney()}`,
                },
                {
                    name: t('common.status'),
                    key: 'status',
                    mobileTitleHidden: true,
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
                            ].charityTicket({ id: ticket.id })}
                        />
                    ),
                },
            ],
            [t],
        )

        return (
            <ModuleLayout className={s.wrapper}>
                <Table<CharityTicket>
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
            </ModuleLayout>
        )
    },
)

interface Props {
    data: PaginationRequestData<CharityTicket>
}
