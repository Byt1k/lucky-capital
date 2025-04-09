import React, { useEffect, useRef, useState, useTransition } from 'react'
import { Payment, deletePayment } from '@/entities/payments'
import s from '../../index.module.scss'
import ModuleLayout from '@/shared/ui/module-layout'
import { useTranslation } from '@/shared/lib/translations'
import Tag from '@/shared/ui/tag'
import AssociationList, {
    AssociationListType,
} from '@/shared/ui/association-list'
import { svgIcons } from '@/shared/lib/svgIcons'
import { QRCode } from 'antd'
import { useCopyText } from '@/shared/lib/copy-text'
import Button from '@/shared/ui/button'
import { toast } from 'react-toastify'
import PopupConfirm from '@/shared/ui/popup-confirm'

export const LastActivePayment: React.FC<Props> = React.memo(
    ({ payment, fetchPayment }) => {
        const { t } = useTranslation()
        const { copyText } = useCopyText()

        const sendingItems: AssociationListType<'common'> = {
            'common.amount': `${payment.payCurrency.toUpperCase()} ${payment.payAmount}`,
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

        const receiveItems: AssociationListType<'common'> = {
            'common.amount': `${payment.priceCurrency.toUpperCase()} ${payment.priceAmount}`,
            // @ts-ignore
            'balances.balance': (
                <span className={s.balance}>
                    {{
                        DepositToPro: 'Pro',
                        DepositToClassic: 'Classic'
                    }[payment.type]}
                </span>
            )
        }

        const [isPending, startTransition] = useTransition()

        const decline = () => {
            startTransition(async () => {
                try {
                    await deletePayment(payment.id)
                    fetchPayment()
                } catch {
                    toast.error(t('errors.something-went-wrong'))
                }
            })
        }

        return (
            <>
                <ModuleLayout className={s.wrapper}>
                    <Progressbar fetchPayment={fetchPayment} />

                    <h3>{`${t('common.ticket')} ${payment.id}`}</h3>
                    <Tag variant="progress" className={s.status}>{t('common.waiting')}</Tag>
                    <p>{t('balances.user-deposit-instruction')}</p>

                    <PopupConfirm
                        title={t('payments.deleting-payment-title')}
                        description={t('payments.deleting-payment-description')}
                        onOk={decline}
                    >
                        <Button
                            variant="secondary"
                            className="max-w-max"
                            disabled={isPending}
                        >
                            {t('payments.decline-payment')}
                        </Button>
                    </PopupConfirm>
                </ModuleLayout>

                <ModuleLayout className={s.wrapper}>
                    <h3>{t('payments.you-sending')}</h3>
                    <AssociationList items={sendingItems} />
                </ModuleLayout>

                <ModuleLayout className={s.wrapper}>
                    <h3>{t('payments.you-receive')}</h3>
                    <AssociationList items={receiveItems} />
                </ModuleLayout>

                <ModuleLayout className={s.wrapper}>
                    <h3 className="text-center">{t('payments.payment-qr-code')}</h3>
                    <QRCode
                        className={s.qrcode}
                        value={`tron:${payment.payAddress}?amount=${payment.payAmount}`}
                        size={240}
                    />
                    <div className={s.amount}>
                        <h3>{`${payment.payAmount} ${payment.payCurrency.toUpperCase()}`}</h3>
                    </div>
                </ModuleLayout>
            </>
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