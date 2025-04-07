import React from 'react'
import Tag, { TagProps } from '@/shared/ui/tag'
import { useTranslation } from '@/shared/lib/translations'

export const TicketStatusTag: React.FC<Props> = ({ status, onClick }) => {
    const { t } = useTranslation()

    return (
        <Tag
            variant={
                {
                    Open: 'info',
                    InProgress: 'progress',
                    ClosedByUser: 'dark',
                    Rejected: 'danger',
                    ClosedSuccessfully: 'success',
                }[status] as TagProps['variant']
            }
            onClick={onClick}
        >
            {t(`ticket-statuses.${status}`)}
        </Tag>
    )
}

export default React.memo(TicketStatusTag)

interface Props {
    status: TicketStatus
    onClick?: () => void
}

export type TicketStatus =
    | 'Open'
    | 'InProgress'
    | 'ClosedByUser'
    | 'Rejected'
    | 'ClosedSuccessfully'
