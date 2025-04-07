import React from 'react'
import s from './index.module.scss'
import { useTranslation } from '@/shared/lib/translations'
import ModuleLayout from '@/shared/ui/module-layout'
import Progressbar from '@/shared/ui/progressbar'
import { UserEntity } from '../../model/domain'
import { useCurrentUser } from '../../model/use-current-user'

export const AccountStatus: React.FC<Props> = React.memo(({ className, user }) => {
    const { t } = useTranslation()
    const { user: currentUser } = useCurrentUser()

    const terms: string[] = []

    if ((user.balance.pro ?? 0) < user.marketing.proBalanceToTheNextLevel) {
        terms.push(t('user.need-pro-deposit'))
    }

    if (user.marketing.referralMoney < user.marketing.referralMoneyToTheNextLevel) {
        terms.push(t('user.need-referral-pro-deposit'))
    }

    return (
        <ModuleLayout className={className}>
            <div className={s.head}>
                <h3>{t('user.account-status')}</h3>
                <div className={s.status}>LC {user.marketing.accountLevel}</div>
            </div>

            {user.id === currentUser.id && terms.length && (
                <div className={s.terms}>
                    <p>{t('user.next-level-terms')}</p>
                    {terms.map((item, index) => (
                        <p>{`${index + 1}. ${item}`}</p>
                    ))}
                </div>
            )}

            <div className={s.item}>
            <p>{t('user.pro-balance-next-level')}:</p>
                <Progressbar
                    value={user.balance.pro ?? 0}
                    total={user.marketing.proBalanceToTheNextLevel}
                />
            </div>
            <div className={s.item}>
                <p>{t('user.referral-deposits-next-level')}:</p>
                <Progressbar
                    value={user.marketing.referralMoney}
                    total={user.marketing.referralMoneyToTheNextLevel}
                />
            </div>
        </ModuleLayout>
    )
})

interface Props {
    className?: string
    user: UserEntity
}
