import React, { SetStateAction, useMemo, useTransition } from 'react'
import ModuleLayout from '@/shared/ui/module-layout'
import s from './index.module.scss'
import Button from '@/shared/ui/button'
import { useTranslation } from '@/shared/lib/translations'
import InputRangeDateTime, {
    RangeDateTimeValue,
} from '@/shared/ui/datepicker/input-range-datetime'
import { PaginationRequestData } from '@/shared/lib/pagination-request'
import { SystemPayment } from '../../model/domain'
import Table, { TableColumns } from '@/shared/ui/table'
import Pagination from '@/shared/ui/pagination'
import { ticksToDate } from '@/shared/lib/datetime-converter'
import Tag from '@/shared/ui/tag'
import { toast } from 'react-toastify'
import {
    percentsValidationSchema,
    updateSystemPayment,
} from '../../api/update-system-payment'
import { useSystemPaymentsEmitter } from '../../model/system-payments-emitter'
import { downloadSystemPayments } from '../../api/download-system-payments'
import { SystemBalanceType } from '@/entities/balance'
import { dateToTicksUTC } from '@/shared/lib/datetime-converter'
import { useCurrentUser } from '@/entities/user'

export const SystemPaymentsModule: React.FC<Props> = ({
    balanceName,
    selectedDate,
    setSelectedDate,
    data: { list, isPending, total, pageSize, currentPage, setCurrentPage },
}) => {
    const { t } = useTranslation()
    const { emit } = useSystemPaymentsEmitter()
    const [isDownloading, startDownloading] = useTransition()
    const { user } = useCurrentUser()

    const download = () => {
        startDownloading(async () => {
            try {
                await downloadSystemPayments({
                    page: currentPage,
                    pageSize: pageSize,
                    balanceName: balanceName,
                    startFrom: dateToTicksUTC(selectedDate.startDate),
                    startTo: dateToTicksUTC(selectedDate.endDate, { inclusive: true }),
                })
            } catch {
                toast.error(t('errors.something-went-wrong'))
            }
        })
    }

    const columns = useMemo(
        (): TableColumns<SystemPayment> => [
            {
                name: t('common.date'),
                key: 'date',
                render: payment =>
                    ticksToDate(payment.startedAtUtc, 'datetime'),
            },
            {
                name: `${t('payments.payment')}, %`,
                key: 'amount',
                dataIndex: 'percents',
                editable: payment => !payment.finishedAtUtc && user.role !== 'lc-accountant',
                action: async (payment, value) => {
                    try {
                        percentsValidationSchema.parse(+value)
                    } catch {
                        toast.error(
                            t('errors.invalid-percents', { min: '-100' }),
                        )
                        return
                    }

                    try {
                        await updateSystemPayment(payment.id, {
                            percents: +value,
                        })

                        emit(payment.balanceName)

                        toast.success(t('common.saved'))
                    } catch {
                        toast.error(t('errors.something-went-wrong'))
                    }
                },
            },
            {
                name: t('common.status'),
                key: 'status',
                mobileTitleHidden: true,
                render: payment =>
                    payment?.finishedAtUtc ? (
                        <Tag variant="success">
                            {t('payment-statuses.Finished')}
                        </Tag>
                    ) : (
                        <Tag variant="progress">
                            {t('payment-statuses.Waiting')}
                        </Tag>
                    ),
            },
        ],
        [t, user],
    )

    return (
        <ModuleLayout>
            <div className={s.head}>
                <h3>{t('payments.payment-plan', { name: balanceName })}</h3>
                <Button onClick={download} disabled={isDownloading}>
                    {t('common.download')}
                </Button>
            </div>

            <div className={s.filter}>
                <InputRangeDateTime
                    value={selectedDate}
                    onChange={setSelectedDate}
                    className="max-w-[50%]"
                />
            </div>

            <Table<SystemPayment>
                columns={columns}
                data={list}
                loading={isPending}
            />

            <Pagination
                current={currentPage}
                onChange={setCurrentPage}
                pageSize={pageSize}
                total={total}
                className={s.pagination}
            />
        </ModuleLayout>
    )
}

interface Props {
    balanceName: SystemBalanceType
    selectedDate: RangeDateTimeValue
    setSelectedDate: React.Dispatch<SetStateAction<RangeDateTimeValue>>
    data: PaginationRequestData<SystemPayment>
}
