import React from 'react'
import Alert from '@/shared/ui/alert'
import s from './index.module.scss'
import { useTranslation } from '@/shared/lib/translations'
import { Link } from 'react-router-dom'
import { routes } from '@/kernel/routes'

const Content: React.FC<Props> = ({ daysCount }) => {
    const { t } = useTranslation()

    return (
        <div className={s.content}>
            <p>
                {t('warnings.account-will-deactivated', {
                    daysCount: String(daysCount),
                })}
            </p>
            <Link to={routes.user.topUpBalance()}>{t('balances.top-up')}</Link>
        </div>
    )
}

export const AccountWillDeactivatedWarning: React.FC<Props> = props => {
    return (
        <Alert className={s.alert} content={<Content {...props} />} closable />
    )
}

interface Props {
    daysCount: number
}
