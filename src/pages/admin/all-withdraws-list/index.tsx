import React, { useState } from 'react'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { useTranslation } from '@/shared/lib/translations'
import s from './index.module.scss'
import {
    TicketsListTable,
    getAllWithdrawTicketsList,
} from '@/entities/withdrawal-ticket'
import { usePaginationRequest } from '@/shared/lib/pagination-request'
import Pagination, { RowsCountSelect } from '@/shared/ui/pagination'
import ModuleLayout from '@/shared/ui/module-layout'
import Select from '@/shared/ui/select/select'
import InputRangeDateTime, {
    RangeDateTimeValue,
} from '@/shared/ui/datepicker/input-range-datetime'
import { dateToTicksUTC } from '@/shared/lib/datetime-converter'
import { TicketStatus } from '@/shared/ui/ticket-status-tag'

const withdrawStatuses: TicketStatus[] = [
    'Open',
    'InProgress',
    'ClosedSuccessfully',
    'Rejected',
]

const AllWithdrawalsPage = () => {
    const { t } = useTranslation()
    const [selectedStatus, setSelectedStatus] = useState<TicketStatus>()
    const [period, setPeriod] = useState<RangeDateTimeValue>({
        startDate: null,
        endDate: null,
    })

    const data = usePaginationRequest(getAllWithdrawTicketsList, {
        params: {
            status: selectedStatus,
            from: dateToTicksUTC(period.startDate),
            to: dateToTicksUTC(period.endDate, { inclusive: true }),
        },
    })

    return (
        <>
            <Breadcrumbs items={[<span>{t('navigation.withdrawal')}</span>]} />
            <h1 className={s.title}>{t('withdrawals.withdrawal-tickets')}</h1>
            <ModuleLayout className={s.wrapper}>
                <div className={s.filter}>
                    <Select
                        className="max-w-[250px]"
                        options={withdrawStatuses.map(item => ({
                            value: item,
                            label: t(`ticket-statuses.${item}`),
                        }))}
                        value={selectedStatus}
                        onChange={v => setSelectedStatus(v as TicketStatus)}
                        placeholder={t('common.all-statuses')}
                        allowClear
                    />
                    <InputRangeDateTime value={period} onChange={setPeriod} />
                </div>

                <TicketsListTable data={data} />
            </ModuleLayout>
        </>
    )
}

export default AllWithdrawalsPage
