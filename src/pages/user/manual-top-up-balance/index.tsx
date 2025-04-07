import React, { useCallback, useEffect, useState } from 'react'
import { TopUpBalanceForm } from './ui/form'
import { LastActivePayment } from './ui/last-active-payment'
import s from './index.module.scss'
import { Link } from 'react-router-dom'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { useTranslation } from '@/shared/lib/translations'
import { routes } from '@/kernel/routes'
import { getLastActivePayment, Payment } from '@/entities/payments'
import Preloader from '@/shared/ui/preloader'

const ManualTopUpBalancePage = () => {
    const { t } = useTranslation()
    const [lastPayment, setLastPayment] = useState<Payment | null | 'error'>()

    const fetchLastActivePayment = useCallback(async () => {
        try {
            const res = await getLastActivePayment()
            setLastPayment(res)
            console.log(res)
        } catch (e: any) {
            if (e.status === 404) {
                setLastPayment(null)
            } else {
                setLastPayment('error')
            }
        }
    }, [])

    useEffect(() => {
        fetchLastActivePayment()
    }, [])

    if (lastPayment === undefined) {
        return <Preloader />
    }

    if (lastPayment === 'error') {
        return <div>{t('payments.no-last-payment')}</div>
    }

    return (
        <>
            <div className={s.head}>
                <Breadcrumbs
                    items={[
                        <Link to={routes.user.topUpBalance()}>{t('navigation.top-up')}</Link>,
                        <span>{t('balances.top-up-balance')}</span>,
                    ]}
                />
                {!lastPayment && (
                    <>
                        <h1>{t('balances.top-up-balance')}</h1>
                        <p className={s.description}>
                            {t('balances.manual-top-up-description')}
                        </p>
                    </>
                )}
            </div>
            {!lastPayment ? (
                <TopUpBalanceForm
                    fetchLastActivePayment={fetchLastActivePayment}
                />
            ) : (
                <LastActivePayment
                    payment={lastPayment}
                    fetchPayment={fetchLastActivePayment}
                />
            )}
        </>
    )
}

export default ManualTopUpBalancePage
