import React, { useCallback, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import classNames from 'classnames'
import { useNavigation, Navigation as NavigationType } from '@/shared/lib/navigation'
import { useTranslation } from '@/shared/lib/translations'
import { routes } from '@/kernel/routes'
import Badge from '@/shared/ui/badge'
import s from './index.module.scss'
import useLongPolling from '@/shared/lib/long-polling'
import { getOpenWithdrawsTicketsCount } from '@/entities/withdrawal-ticket'
import { useCurrentUser, UserRole } from '@/entities/user'

export const Navigation: React.FC<Props> = ({ className }) => {
    const { t } = useTranslation()
    const { user: currentUser } = useCurrentUser()
    const { pathname } = useLocation()
    const { navigation } = useNavigation()

    const [withdrawsCount, setWithdrawsCount] = useState(0)

    const getWithdrawsCount = useCallback(() => {
        if ((['lc-user', 'lc-sys-admin'] as UserRole[]).includes(currentUser.role)) {
            return
        }

        getOpenWithdrawsTicketsCount()
            .then(({ amount }) => setWithdrawsCount(amount))
            .catch(() => setWithdrawsCount(prev => prev))
    }, [currentUser])

    useLongPolling(getWithdrawsCount, 60000)

    const headerNavigation = useMemo((): NavigationType => navigation.map(item => {
        if (item.link === routes.admin.withdrawals()) {
            return {
                link: item.link,
                label: <Badge value={withdrawsCount}>
                    {t('navigation.payments')}
                </Badge>
            }
        }

        return item
    }), [t])

    return (
        <nav className={classNames(s.menu, className)}>
            {headerNavigation.map((item, index) => (
                <Link
                    key={index}
                    to={item.link}
                    className={classNames(s.item, {
                        [s.active]: pathname === item.link,
                    })}
                >
                    {item.label}
                </Link>
            ))}
        </nav>
    )
}

interface Props {
    className?: string
}
