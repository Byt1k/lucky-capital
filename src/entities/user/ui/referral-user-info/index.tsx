import React from 'react'
import { useUser } from '../../model/use-user'
import s from './index.module.scss'
import { svgIcons } from '@/shared/lib/svgIcons'
import { useTranslation } from '@/shared/lib/translations'
import { Link } from 'react-router-dom'
import { routes } from '@/kernel/routes'

export const ReferralUserInfo: React.FC<Props> = ({ referrerId, userId }) => {
    const { t } = useTranslation()
    const { user: referrerUser } = useUser(referrerId ?? undefined)
    const { user } = useUser(userId)

    if (!user) return

    return (
        <div className={s.wrapper}>
            {referrerUser && (
                <Link to={routes.admin.accountsItem({ id: referrerUser.id})} className={s.userInfo}>
                    <div className={s.icon}>{svgIcons.parentUser}</div>
                    <div className={s.info}>
                        <span>{t('user.referrer-user')}</span>
                        <div className="flex items-center gap-1">
                            <span>{t('common.id').toLowerCase()}:</span>
                            <div className="flex items-center gap-4">
                                <p>{referrerUser.accountId}</p>
                                <span className={s.separator} />
                                <p>{referrerUser.name}</p>
                            </div>
                        </div>
                    </div>
                </Link>
            )}
            <div className={s.info}>
                <span>{t('user.amount-referrals')}</span>
                <p>{user.marketing.amountOfReferrals}</p>
            </div>
            <div className={s.info}>
                <span>{t('user.amount-attracted-money')}</span>
                <p>$ {user.marketing.referralMoney.toMoney()}</p>
            </div>
        </div>
    )
}

interface Props {
    referrerId: string | null
    userId: string
}
