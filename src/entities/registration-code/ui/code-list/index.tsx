import React, { SetStateAction } from 'react'
import { RegistrationCode } from '../../model/domain'
import { useTranslation } from '@/shared/lib/translations'
import ModuleLayout from '@/shared/ui/module-layout'
import Pagination from '@/shared/ui/pagination'
import Table, { TableColumns } from '@/shared/ui/table'
import { ticksToDate } from '@/shared/lib/datetime-converter'
import { svgIcons } from '@/shared/lib/svgIcons'
import { useCopyText } from '@/shared/lib/copy-text'
import Button from '@/shared/ui/button'
import s from './index.module.scss'
import { hostname, routes } from '@/kernel/routes'

export const CodeList: React.FC<Props> = ({
    list,
    page,
    setPage,
    pageSize,
    total,
    handleDelete,
    isPending,
}) => {
    const { t } = useTranslation()
    const { copyText } = useCopyText()

    const copy = (code: string) => {
        const link = `${hostname}${routes.signUp({ referralCode: code })}`
        copyText(link)
    }

    const columns: TableColumns<RegistrationCode> = [
        {
            name: t('register-codes.code'),
            key: 'code',
            render: record => (
                <div className="flex items-center gap-2">
                    {record.code}
                    <button onClick={() => copy(record.code)}>
                        {svgIcons.copy}
                    </button>
                </div>
            ),
        },
        {
            name: t('common.validity-period'),
            key: 'date',
            render: record => {
                if (record.endDateAtUtc) {
                    const startDate = ticksToDate(record.startDateAtUtc)
                    const endDate = ticksToDate(record.endDateAtUtc)

                    return `${startDate} - ${endDate}`
                }

                return t('common.indefinitely')
            },
        },
        {
            key: 'actions',
            className: s.actionColumn,
            render: ({ id }) => (
                <Button
                    variant="outlined"
                    onClick={() => handleDelete(id)}
                    className="ml-auto"
                >
                    {t('common.delete')}
                </Button>
            ),
        },
    ]

    return (
        <ModuleLayout>
            <h3>{t('register-codes.title')}</h3>
            <Table<RegistrationCode>
                columns={columns}
                data={list}
                loading={isPending}
            />
            <Pagination
                current={page}
                onChange={setPage}
                total={total}
                pageSize={pageSize}
                className="ml-auto"
            />
        </ModuleLayout>
    )
}

interface Props {
    list: RegistrationCode[]
    page: number
    setPage: React.Dispatch<SetStateAction<number>>
    total: number
    pageSize: number
    handleDelete: (action: string) => void
    isPending: boolean
}
