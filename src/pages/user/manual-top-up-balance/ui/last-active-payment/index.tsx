import React, { useEffect, useRef, useState } from 'react'
import { Payment } from '@/entities/payments'
import s from '../../index.module.scss'
import ModuleLayout from '@/shared/ui/module-layout'
import { useTranslation } from '@/shared/lib/translations'
import Tag from '@/shared/ui/tag'
import AssociationList, {
    AssociationListType,
} from '@/shared/ui/association-list'
import { svgIcons } from '@/shared/lib/svgIcons'
import classNames from 'classnames'
import { QRCode } from 'antd'
import { useCopyText } from '@/shared/lib/copy-text'

export const LastActivePayment: React.FC<Props> = React.memo(
    ({ payment, fetchPayment }) => {
        const { t } = useTranslation()
        const { copyText } = useCopyText()

        const items: AssociationListType<'common'> = {
            'common.amount': `${payment.priceCurrency.toUpperCase()} ${payment.priceAmount}`,
            'common.amount-currency': `${payment.payCurrency.toUpperCase()} ${payment.payAmount}`,
            'common.received-amount': `${payment.payCurrency.toUpperCase()} ${payment.amountReceived}`,
            'common.wallet-address': (
                <button
                    className={s.walletAddress}
                    onClick={() => copyText(payment.payAddress)}
                >
                    {payment.payAddress}
                    {svgIcons.copy}
                </button>
            ),
        }

        return (
            <ModuleLayout className={classNames(s.wrapper, s.lastPayment)}>
                <Progressbar fetchPayment={fetchPayment} />

                <h3>
                    {t('balances.deposit-balance', {
                        name: {
                            DepositToClassic: 'Classic',
                            DepositToPro: 'Pro',
                        }[payment.type],
                    })}
                </h3>
                <p>{t('balances.user-deposit-instruction')}</p>
                <div className={s.status}>
                    <p>{t('common.status')}</p>
                    <Tag variant="progress">{t('common.waiting')}</Tag>
                </div>
                <AssociationList items={items} />
                <QRCode
                    className={s.qrcode}
                    value={`tron:${payment.payAddress}?amount=${payment.payAmount}`}
                    size={240}
                />
            </ModuleLayout>
        )
    },
)

interface Props {
    payment: Payment
    fetchPayment: () => Promise<void>
}

function Progressbar({ fetchPayment }: { fetchPayment: () => void }) {
    const timerIdRef = useRef<NodeJS.Timeout>(null)
    const [timerValue, setTimerValue] = useState(0)

    useEffect(() => {
        timerIdRef.current = setInterval(() => {
            setTimerValue(prev => prev + 1)
        }, 1000)

        return () => {
            if (timerIdRef.current) {
                clearInterval(timerIdRef.current)
            }
        }
    }, [])

    useEffect(() => {
        if (timerValue >= 60 && timerIdRef.current) {
            clearInterval(timerIdRef.current)
            fetchPayment()

            setTimerValue(0)
            timerIdRef.current = setInterval(() => {
                setTimerValue(prev => prev + 1)
            }, 1000)
        }
    }, [timerValue])

    return (
        <div className={s.progressbar} style={{ width: `${timerValue * 100 / 60}%` }} />
    )
}