import React from 'react'
import { useTranslation } from '@/shared/lib/translations'
import ModuleLayout from '@/shared/ui/module-layout'
import Input from '@/shared/ui/input'
import { WithdrawTicket } from '../../model/domain'
import { parsePaymentDetail } from '@/entities/payment-detail'
import s from './index.module.scss'
import { useCurrentUser } from '@/entities/user'

export const TicketInfo: React.FC<Props> = ({ className, ticket }) => {
    const { t } = useTranslation()
    const { user } = useCurrentUser()

    return (
        <ModuleLayout className={className}>
            <h3>{t('common.ticket-info')}</h3>
            <Input
                label={t('common.id')}
                defaultValue={ticket.id}
                locked
                className={s.idInput}
            />
            <Input
                label={t('withdrawals.input-balance-label')}
                defaultValue={ticket.withdrawFrom}
                locked
            />
            <Input
                label={t('withdrawals.withdrawal-method')}
                defaultValue={
                    {
                        BankCard: t('payment-details.bank-card'),
                        CryptoAddress: t('payment-details.crypto'),
                    }[ticket.withdrawMethod]
                }
                locked
            />
            <Input
                label={t('common.currency')}
                defaultValue={ticket.withdrawCurrency.toUpperCase()}
                locked
            />

            {user.role === 'lc-user' && (
                <Input
                    label={t('withdrawals.withdrawals-details')}
                    defaultValue={parsePaymentDetail({
                        type: ticket.withdrawMethod,
                        details: ticket.withdrawToDetails,
                        id: '',
                        name: ticket.withdrawToName,
                        currency: ticket.withdrawCurrency,
                    }).name}
                    locked
                />
            )}

            <Input
                label={t('withdrawals.withdrawals-amount')}
                defaultValue={ticket.amountInUsd}
                locked
            />
            {/*<Input*/}
            {/*    label={t('withdrawals.available-withdrawal')}*/}
            {/*    locked*/}
            {/*/>*/}
        </ModuleLayout>
    )
}

interface Props {
    className?: string
    ticket: WithdrawTicket
}
