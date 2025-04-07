import React from 'react'
import { useTranslation } from '@/shared/lib/translations'
import ModuleLayout from '@/shared/ui/module-layout'
import Input from '@/shared/ui/input'
import { WithdrawTicket } from '@/entities/withdrawal-ticket'
import { BankCardDetails, CryptoAddressDetails, parsePaymentDetail } from '../../model/domain'

export const TicketPaymentDetails: React.FC<Props> = React.memo(({ className, ticket }) => {
    const { t } = useTranslation()

    const paymentDetails = {
        type: ticket.withdrawMethod,
        details: ticket.withdrawToDetails,
        id: '',
        name: ticket.withdrawToName,
        currency: ticket.withdrawCurrency,
    }

    const parsedPaymentDetails: Record<string, string> = {
        [t('common.title')]: paymentDetails.name,
        [t('common.currency')]: paymentDetails.currency.toUpperCase(),
    }

    const res = parsePaymentDetail(paymentDetails)

    if (paymentDetails.type === 'BankCard') {
        const { Number, Country, BankName, Name, Phone } = (res as BankCardDetails).details

        parsedPaymentDetails[t('payment-details.bank-card')] = Number
        parsedPaymentDetails[t('payment-details.bank-name')] = BankName
        parsedPaymentDetails[t('payment-details.bank-country')] = Country
        parsedPaymentDetails[t('payment-details.cardholder')] = Name
        parsedPaymentDetails[t('payment-details.phone-number')] = Phone
    }

    if (paymentDetails.type === 'CryptoAddress') {
        const { CryptoAddress } = (res as CryptoAddressDetails).details
        parsedPaymentDetails[t('common.wallet-address')] = CryptoAddress
    }

    return (
        <ModuleLayout className={className}>
            <h3>{t('user.payment-details')}</h3>
            {Object.entries(parsedPaymentDetails).map(([label, value]) => (
                <Input
                    key={label}
                    label={label}
                    defaultValue={value}
                    locked
                />
            ))}
        </ModuleLayout>
    )
})

interface Props {
    className?: string
    ticket: WithdrawTicket
}
