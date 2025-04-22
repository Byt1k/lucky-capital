import React, { useMemo, useState, useTransition } from 'react'
import s from './index.module.scss'
import { TicketStatus } from '../ticket-status-tag'
import { svgIcons } from '@/shared/lib/svgIcons'
import { useClickOutside } from '@/shared/lib/click-outside'
import classNames from 'classnames'
import Popup from '@/shared/ui/popup'
import Button from '@/shared/ui/button'
import { useTranslation } from '@/shared/lib/translations'
import { toast } from 'react-toastify'
import { TicketStatusTag } from '../ticket-status-tag'

export const TicketStatusSwitcher: React.FC<Props> = ({
    ticketId,
    current,
    action,
    refreshTicket,
    isUserRole = false,
}) => {
    const { t } = useTranslation()
    const { ref, active, setActive } = useClickOutside()

    const [selectedStatus, setSelectedStatus] = useState<TicketStatus | null>(
        null,
    )
    const [isConfirm, setIsConfirm] = useState(false)

    const options = useMemo((): TicketStatus[] => {
        // For users, only show ClosedByUser option when ticket is Open
        if (isUserRole) {
            if (current === 'Open') {
                return ['ClosedByUser']
            }
            return []
        }

        // For admins, show different options based on current status
        switch (current) {
            case 'Open':
                return ['InProgress']
            case 'InProgress':
                return ['ClosedSuccessfully', 'Rejected']
            case 'ClosedSuccessfully':
            case 'ClosedByUser':
            case 'Rejected':
                return []
            default:
                return []
        }
    }, [current, isUserRole])

    const [isPending, startTransition] = useTransition()

    const changeStatus = () => {
        startTransition(async () => {
            try {
                await action(ticketId, selectedStatus!)
                refreshTicket?.()
                toast.success(t('common.saved'))
                setIsConfirm(false)
                setSelectedStatus(null)
            } catch {
                toast.error(t('errors.something-went-wrong'))
            }
        })
    }

    return (
        <>
            <div className={classNames(s.switcher, { [s.active]: active })}>
                <div
                    ref={ref}
                    className={s.value}
                    onClick={() => setActive(prev => !prev)}
                >
                    <TicketStatusTag status={current} className={s.tag} />
                    {options.length > 0 && svgIcons.dropdownArrow}
                </div>
                <div className={s.dropdown}>
                    {options.map(status => (
                        <TicketStatusTag
                            key={status}
                            status={status}
                            onClick={() => {
                                setSelectedStatus(status)
                                setIsConfirm(true)
                            }}
                            className={s.tag}
                        />
                    ))}
                </div>
            </div>

            <Popup
                active={isConfirm}
                setActive={setIsConfirm}
                title={t('common.change-status-title')}
                content={
                    <div className="flex flex-col gap-2">
                        <span>{t('common.change-status-description')}</span>
                        <TicketStatusTag status={selectedStatus!} />
                    </div>
                }
                actions={
                    <div className={s.actions}>
                        <Button onClick={changeStatus} disabled={isPending}>
                            {t('common.yes')}
                        </Button>
                        <Button
                            variant="secondary"
                            onClick={() => {
                                setIsConfirm(false)
                                setSelectedStatus(null)
                            }}
                        >
                            {t('common.no')}
                        </Button>
                    </div>
                }
            />
        </>
    )
}

export default React.memo(TicketStatusSwitcher)

interface Props {
    ticketId: string
    current: TicketStatus
    action: (ticketId: string, status: TicketStatus) => Promise<void>
    refreshTicket?: () => void
    isUserRole?: boolean
}
