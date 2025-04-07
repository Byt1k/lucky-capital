import React, { useEffect, useState } from 'react'
import s from './index.module.scss'
import { useTranslation } from '@/shared/lib/translations'
import ModuleLayout from '@/shared/ui/module-layout'
import InputCopy from '@/shared/ui/input-copy'
import { hostname, routes } from '@/kernel/routes'
import { getMyRegCodes, RegistrationCode } from '@/entities/registration-code'

export const ReferralProgram: React.FC<Props> = React.memo(({ className }) => {
    const { t } = useTranslation()
    const [myReferralCode, setMyReferralCode] =
        useState<RegistrationCode | null>(null)

    useEffect(() => {
        getMyRegCodes({ page: 1, pageSize: 1 })
            .then(res => setMyReferralCode(res[0]))
            .catch(() => setMyReferralCode(null))
    }, [])

    if (!myReferralCode) return

    const referralLink = `${hostname}${routes.signUp({ referralCode: myReferralCode.code })}`

    return (
        <ModuleLayout className={className}>
            <h3>{t('user.referral-program')}</h3>
            <p className={s.description}>{t('user.referral-invite-text')}:</p>
            <div className={s.grid}>
                <InputCopy value={referralLink} />
                <InputCopy value={myReferralCode.code} />
            </div>
        </ModuleLayout>
    )
})

interface Props {
    className?: string
}
