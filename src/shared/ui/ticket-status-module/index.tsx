import React, { useState } from 'react'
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
import TicketStatusTag, { TicketStatus } from '@/shared/ui/ticket-status-tag'
import { Link } from 'react-router-dom'
import { routes } from '@/kernel/routes'
import s from './index.module.scss'
import Button from '@/shared/ui/button'
import Popup from '@/shared/ui/popup'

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
    
    // State for the confirmation dialog
    const [isCloseDialogOpen, setIsCloseDialogOpen] = useState(false)
    const [isClosingPending, setIsClosingPending] = useState(false)

    const handleCloseTicket = async () => {
        setIsClosingPending(true)
        try {
            await changeTicketStatusAction(ticket.id, 'ClosedByUser')
            refreshTicket?.()
            setIsCloseDialogOpen(false)
        } catch (error) {
            console.error('Error closing ticket:', error)
        } finally {
            setIsClosingPending(false)
        }
    }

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

    const isUserWithOpenTicket = role === 'lc-user' && ticket.status === 'Open'

    return (
        <ModuleLayout className={className}>
            <div className="flex items-center justify-between">
                <h3>{t('common.ticket-status')}</h3>

                {role === 'lc-user' ? (
                    <>
                        {isUserWithOpenTicket && (
                            <Button 
                                variant="secondary" 
                                onClick={() => setIsCloseDialogOpen(true)}
                                className="mr-3"
                            >
                                {t('common.close-ticket')}
                            </Button>
                        )}
                        <TicketStatusTag status={ticket.status} />
                        
                        <Popup
                            active={isCloseDialogOpen}
                            setActive={setIsCloseDialogOpen}
                            title={t('common.close-ticket')}
                            content={t('common.close-ticket-confirmation')}
                            actions={
                                <div className="flex gap-3">
                                    <Button 
                                        onClick={handleCloseTicket}
                                        disabled={isClosingPending}
                                    >
                                        {t('common.yes')}
                                    </Button>
                                    <Button
                                        variant="secondary"
                                        onClick={() => setIsCloseDialogOpen(false)}
                                    >
                                        {t('common.no')}
                                    </Button>
                                </div>
                            }
                        />
                    </>
                ) : (
                    <TicketStatusSwitcher
                        ticketId={ticket.id}
                        current={ticket.status}
                        action={changeTicketStatusAction}
                        refreshTicket={refreshTicket}
                        isUserRole={false}
                    />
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
