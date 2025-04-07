import React from 'react'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { useTranslation } from '@/shared/lib/translations'
import { Link, useParams } from 'react-router-dom'
import { routes } from '@/kernel/routes'
import s from './index.module.scss'
import {
    TicketInfo,
    TicketComments,
    useWithdrawTicket,
    updateWithdrawTicketStatus,
} from '@/entities/withdrawal-ticket'
import TicketStatusModule from '@/shared/ui/ticket-status-module'
import { TicketPaymentDetails } from '../../../entities/payment-detail'
import Preloader from '@/shared/ui/preloader'

const AllWithdrawalsItemPage = () => {
    const { t } = useTranslation()
    const { id } = useParams<{ id: string }>()

    const {
        ticket,
        isPending,
        addComment,
        needRefresh: refreshTicket,
    } = useWithdrawTicket(id)

    if (isPending) {
        return <Preloader />
    }

    return (
        <>
            <Breadcrumbs
                items={[
                    <Link to={routes.admin.withdrawals()}>
                        {t('navigation.withdrawal')}
                    </Link>,
                    <span>{t('common.ticket')}</span>,
                ]}
            />
            <h1 className={s.title}>{t('common.ticket')}</h1>
            {!ticket ? (
                <p className="mt-2">{t('common.no-ticket')}</p>
            ) : (
                <div className={s.grid}>
                    <div className={s.column}>
                        <TicketInfo className={s.ticketInfo} ticket={ticket} />
                        <TicketPaymentDetails ticket={ticket} />
                    </div>
                    <div className={s.column}>
                        <TicketStatusModule
                            ticket={ticket}
                            refreshTicket={refreshTicket}
                            changeTicketStatusAction={
                                updateWithdrawTicketStatus
                            }
                        />
                        <TicketComments
                            ticket={ticket}
                            addCommentToTicketState={addComment}
                        />
                    </div>
                </div>
            )}
        </>
    )
}

export default AllWithdrawalsItemPage
