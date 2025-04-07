import React from 'react'
import { AccountWillDeactivatedWarning } from './ui/account-will-deactivated-warning'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { useTranslation } from '@/shared/lib/translations'
import s from './index.module.scss'
import {
    MyAccountInfo,
    AccountStatus,
    ReferralProgram,
    useCurrentUser,
} from '@/entities/user'
import { UserBalances } from '@/entities/balance'
import { PaymentsModule, SystemPayments } from '@/features/payments'
import { RegistrationCodesModule } from '@/features/registration-code'
import { SystemTransactions } from '@/features/transaction'

const HomePage = () => {
    const { t } = useTranslation()
    const { user } = useCurrentUser()

    return (
        <>
            {user.role === 'lc-user' && user.daysToDeactivate && (
                <AccountWillDeactivatedWarning
                    daysCount={user.daysToDeactivate}
                />
            )}

            <Breadcrumbs items={[<span>{t('navigation.main')}</span>]} />

            <h1 className={s.title}>
                {t('common.welcome')} <span>Lucky Capital</span>
            </h1>

            <div className={s.grid}>
                <MyAccountInfo className={s.accountInfo} />
                {user.role === 'lc-user' && (
                    <>
                        <AccountStatus user={user} />
                        <ReferralProgram />
                    </>
                )}
            </div>

            {user.role === 'lc-user' && <UserBalances />}

            {user.role !== 'lc-user' && (
                <>
                    {user.role !== 'lc-sys-admin' && <PaymentsModule />}

                    <RegistrationCodesModule />

                    {user.role !== 'lc-sys-admin' && (
                        <>
                            <SystemPayments />
                            <SystemTransactions />
                        </>
                    )}
                </>
            )}
        </>
    )
}

export default HomePage
