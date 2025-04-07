import React, { SetStateAction, useMemo } from 'react'
import ModuleLayout from '@/shared/ui/module-layout'
import Input from '@/shared/ui/input'
import s from './index.module.scss'
import { useTranslation } from '@/shared/lib/translations'
import InputRangeDateTime, {
    RangeDateTimeValue,
} from '@/shared/ui/datepicker/input-range-datetime'
import { PaginationRequestData } from '@/shared/lib/pagination-request'
import { PaymentByList } from '../../model/domain'
import Table, { TableColumns } from '@/shared/ui/table'
import Pagination, { RowsCountSelect } from '@/shared/ui/pagination'
import Tag, { TagProps } from '@/shared/ui/tag'
import { Link } from 'react-router-dom'
import { routes } from '@/kernel/routes'
import { ticksToDate } from '@/shared/lib/datetime-converter'

export const PaymentsList: React.FC<Props> = React.memo(
    ({
        title,
        data: {
            list,
            total,
            pageSize,
            setPageSize,
            currentPage,
            setCurrentPage,
            isPending,
        },
        searchTerm,
        setSearchTerm,
        date,
        setDate,
    }) => {
        const { t } = useTranslation()

        const columns = useMemo(
            (): TableColumns<PaymentByList> => [
                {
                    name: t('common.id'),
                    key: 'ID',
                    dataIndex: 'paymentId',
                },
                {
                    name: t('common.type'),
                    key: 'type',
                    className: s.typeColumn,
                    render: payment => t(`payment-types.${payment.type}`),
                },
                {
                    name: t('common.amount'),
                    key: 'amount',
                    mobileTitleHidden: true,
                    className: s.amountColumn,
                    render: payment => (
                        <div className={s.amount}>
                            <span>{t('common.amount-usd')}</span>
                            <p>{`${payment.priceAmount} ${payment.priceCurrency.toUpperCase()}`}</p>
                            <span>{t('common.received-amount')}</span>
                            <p>{`${payment.amountReceived} ${payment.payCurrency.toUpperCase()}`}</p>
                            <span>{t('common.amount-currency')}</span>
                            <p>{`${payment.payAmount} ${payment.payCurrency.toUpperCase()}`}</p>
                        </div>
                    ),
                },
                {
                    name: t('common.status'),
                    key: 'status',
                    mobileTitleHidden: true,
                    className: s.statusColumn,
                    render: ({ status }) => (
                        <Tag
                            variant={
                                {
                                    Waiting: 'info',
                                    Confirming: 'progress',
                                    Confirmed: 'success',
                                    Sending: 'progress',
                                    PartiallyPaid: 'info',
                                    Finished: 'success',
                                    Failed: 'danger',
                                    Refunded: 'danger',
                                    Expired: 'danger',
                                }[status] as TagProps['variant']
                            }
                        >
                            {t(`payment-statuses.${status}`)}
                        </Tag>
                    ),
                },
                {
                    name: t('user.user'),
                    key: 'user',
                    className: s.column,
                    render: ({ userId, userName }) => (
                        <Link
                            to={routes.admin.accountsItem({ id: userId })}
                            className={s.userLink}
                        >
                            {userName}
                        </Link>
                    ),
                },
                {
                    name: t('common.createdAt'),
                    key: 'createdAt',
                    className: s.column,
                    render: ({ createdAtUtc }) =>
                        ticksToDate(createdAtUtc, 'datetime'),
                },
                {
                    name: t('common.updatedAt'),
                    key: 'updatedAt',
                    className: s.column,
                    render: ({ modifiedAtUtc }) =>
                        ticksToDate(modifiedAtUtc, 'datetime'),
                },
            ],
            [t],
        )

        return (
            <ModuleLayout className={s.wrapper}>
                {title && <h3>{title}</h3>}
                <div className={s.filter}>
                    <InputRangeDateTime value={date} onChange={setDate} />
                    <Input
                        placeholder={t('user.user-id')}
                        className="max-w-[350px]"
                        value={searchTerm}
                        onChange={setSearchTerm}
                    />
                </div>
                <Table<PaymentByList>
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
    title?: string
    searchTerm: string
    setSearchTerm: (v: string) => void
    date: RangeDateTimeValue
    setDate: React.Dispatch<SetStateAction<RangeDateTimeValue>>
    data: PaginationRequestData<PaymentByList>
}
