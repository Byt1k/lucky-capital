import React from 'react'
import { useTranslation } from '@/shared/lib/translations'
import ModuleLayout from '@/shared/ui/module-layout'
import AssociationList, {
    AssociationListType,
} from '@/shared/ui/association-list'
import { WithdrawTicket } from '@/entities/withdrawal-ticket'
import { CharityTicket } from '@/entities/charity-ticket'
import { useCurrentUser } from '@/entities/user'
import { ticksToDate } from '@/shared/lib/datetime-converter'
import TicketStatusSwitcher from '@/shared/ui/ticket-status-switcher'
import { TicketStatus, TicketStatusTag } from '@/shared/ui/ticket-status-tag'
import { Link } from 'react-router-dom'
import { routes } from '@/kernel/routes'
import s from './index.module.scss'

const TicketStatusModule: React.FC<Props> = ({
    className,
    ticket,
    changeTicketStatusAction,
    refreshTicket,
}) => {
    const { t } = useTranslation()
    const {
        user: { role },
    } = useCurrentUser()

    const items: AssociationListType<'common'> = {
        'common.createdBy':
            role === 'lc-user' ? (
                ticket.creatorName
            ) : (
                <Link
                    to={routes.admin.accountsItem({ id: ticket.creatorId })}
                    className={s.link}
                >
                    {ticket.creatorName}
                </Link>
            ),
        'common.createdAt': ticksToDate(ticket.createdAtUtc, 'datetime'),
        'common.updatedAt': ticksToDate(ticket.modifiedAtUtc, 'datetime'),
        'common.inProgressAt': ticket.inProgressByUserName ?? undefined,
        'common.closedAt': ticket.finishedByUserName ?? undefined,
    }

    // Show the TicketStatusSwitcher for admins or for users with tickets in "Open" status
    const shouldShowStatusSwitcher = role !== 'lc-user' || ticket.status === 'Open'

    return (
        <ModuleLayout className={className}>
            <div className="flex items-center justify-between">
                <h3>{t('common.ticket-status')}</h3>

                {shouldShowStatusSwitcher ? (
                    <TicketStatusSwitcher
                        ticketId={ticket.id}
                        current={ticket.status}
                        action={changeTicketStatusAction}
                        refreshTicket={refreshTicket}
                        isUserRole={role === 'lc-user'}
                    />
                ) : (
                    <TicketStatusTag status={ticket.status} />
                )}
            </div>
            <AssociationList items={items} />
        </ModuleLayout>
    )
}

export default React.memo(TicketStatusModule)

interface Props {
    className?: string
    ticket: WithdrawTicket | CharityTicket
    changeTicketStatusAction: (
        ticketId: string,
        status: TicketStatus,
    ) => Promise<void>
    refreshTicket?: () => void
}
