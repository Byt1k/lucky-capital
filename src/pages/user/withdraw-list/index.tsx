import React from 'react'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { useTranslation } from '@/shared/lib/translations'
import { Link } from 'react-router-dom'
import { routes } from '@/kernel/routes'
import Button from '@/shared/ui/button'
import s from './index.module.scss'
import { svgIcons } from '@/shared/lib/svgIcons'
import {
    TicketsListTable,
    getMyWithdrawTicketsList,
} from '@/entities/withdrawal-ticket'
import { usePaginationRequest } from '@/shared/lib/pagination-request'
import ModuleLayout from '@/shared/ui/module-layout'

const UserWithdrawalsPage = () => {
    const { t } = useTranslation()
    const data = usePaginationRequest(getMyWithdrawTicketsList)

    return (
        <>
            <Breadcrumbs items={[<span>{t('navigation.withdrawal')}</span>]} />
            <div className={s.head}>
                <h1>{t('withdrawals.withdrawal-tickets')}</h1>
                <Link to={routes.user.createWithdraw()}>
                    <Button asChild>
                        {svgIcons.plus}
                        {t('common.create-ticket')}
                    </Button>
                </Link>
            </div>
            <ModuleLayout>
                <TicketsListTable data={data} />
            </ModuleLayout>
        </>
    )
}

export default UserWithdrawalsPage
