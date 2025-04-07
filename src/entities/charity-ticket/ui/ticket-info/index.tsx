import React from 'react'
import { useTranslation } from '@/shared/lib/translations'
import ModuleLayout from '@/shared/ui/module-layout'
import { CharityTicket } from '../../model/domain'
import AssociationList from '@/shared/ui/association-list'
import s from './index.module.scss'

export const TicketInfo: React.FC<Props> = ({ ticket }) => {
    const { t } = useTranslation()

    return (
        <ModuleLayout className={s.wrapper}>
            <h3>{ticket.title}</h3>
            <p>{ticket.description}</p>
            <AssociationList
                items={{
                    'common.amount': `$ ${ticket.amountInUsd.toMoney()}`,
                }}
            />
        </ModuleLayout>
    )
}

interface Props {
    ticket: CharityTicket
}
