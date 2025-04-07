import React from 'react'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { useTranslation } from '@/shared/lib/translations'
import { Link, useParams } from 'react-router-dom'
import { routes } from '@/kernel/routes'
import s from './index.module.scss'
import {
    useCharityTicket,
    updateCharityTicketStatus,
    TicketInfo,
} from '@/entities/charity-ticket'
import TicketStatusModule from '@/shared/ui/ticket-status-module'

const AdminCharityTicketPage = () => {
    const { t } = useTranslation()
    const { id } = useParams()

    const { ticket, isPending, needRefresh } = useCharityTicket(id)

    return (
        <>
            <Breadcrumbs
                items={[
                    <Link to={routes.admin.charity()}>
                        {t('navigation.charity')}
                    </Link>,
                    <span>{t('common.ticket')}</span>,
                ]}
            />
            <h1 className={s.title}>{t('common.ticket')}</h1>
            {isPending ? (
                <p className="mt-2">{t('common.loading')}...</p>
            ) : !ticket ? (
                <p className="mt-2">{t('common.no-ticket')}</p>
            ) : (
                <div className={s.grid}>
                    <TicketInfo ticket={ticket} />
                    <TicketStatusModule
                        ticket={ticket}
                        refreshTicket={needRefresh}
                        changeTicketStatusAction={updateCharityTicketStatus}
                    />
                </div>
            )}
        </>
    )
}

export default AdminCharityTicketPage
