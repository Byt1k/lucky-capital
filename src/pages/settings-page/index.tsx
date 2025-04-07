import React from 'react'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { useTranslation } from '@/shared/lib/translations'
import s from './index.module.scss'
import {
    AccountStatus,
    PersonalInfo,
    ResetEmail,
    ResetPassword,
    useCurrentUser,
} from '@/entities/user'
import { PaymentDetails } from '@/entities/payment-detail'

const SettingsPage = () => {
    const { t } = useTranslation()
    const { user } = useCurrentUser()

    return (
        <>
            <Breadcrumbs items={[<span>{t('user.personal-account')}</span>]} />
            <h1>{t('user.personal-account')}</h1>
            <div className={s.grid}>
                <div className={s.column}>
                    {user.role === 'lc-user' && <AccountStatus user={user} />}
                    <PersonalInfo />
                </div>
                <div className={s.column}>
                    {/*<ResetEmail />*/}
                    {/*<ResetPassword />*/}
                </div>
            </div>

            {user.role === 'lc-user' && <PaymentDetails />}
        </>
    )
}

export default SettingsPage
