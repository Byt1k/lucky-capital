import React from 'react'
import { routes } from '@/kernel/routes'
import { useCurrentUser } from '@/entities/user'
import { useTranslation } from '@/shared/lib/translations'

export type Navigation = Array<{
    link: string
    label: React.ReactNode
    hidden?: boolean
}>

export const useNavigation = () => {
    const { t } = useTranslation()
    const { user } = useCurrentUser()

    const navigation: Navigation = []

    if (user.role === 'lc-user') {
        const res: Navigation = [
            { link: routes.home(), label: t('navigation.main') },
            { link: routes.user.withdrawals(), label: t('navigation.withdrawal') },
            { link: routes.user.topUpBalance(), label: t('navigation.top-up') },
            { link: routes.user.transactions(), label: t('navigation.transactions') },
            { link: routes.aboutProject(), label: t('navigation.about-project') },
            {
                link: routes.user.charity(),
                label: t('navigation.charity'),
                hidden: user.daysToDeactivate !== null
            },
            { link: routes.user.referrals(), label: t('navigation.referrals') },
        ]

        navigation.push(...res)
    } else {
        const res: Navigation = [
            { link: routes.home(), label: t('navigation.main') },
            {
                link: routes.admin.transactions(),
                label: t('navigation.transactions'),
                hidden: user.role === 'lc-sys-admin',
            },
            { link: routes.admin.accounts(), label: t('navigation.accounts') },
            {
                link: routes.admin.withdrawals(),
                label: t('navigation.payments'),
                hidden: user.role === 'lc-sys-admin',
            },
            { link: routes.aboutProject(), label: t('navigation.about-project') },
            {
                link: routes.admin.charity(),
                label: t('navigation.charity'),
                hidden: user.role === 'lc-sys-admin',
            },
        ]

        navigation.push(...res)
    }

    return { navigation: navigation.filter(item => !item.hidden) }
}
