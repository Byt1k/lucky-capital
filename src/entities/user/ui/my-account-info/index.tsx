import React from 'react'
import s from './index.module.scss'
import { useTranslation } from '@/shared/lib/translations'
import { Link } from 'react-router-dom'
import Button from '@/shared/ui/button'
import ModuleLayout from '@/shared/ui/module-layout'
import AssociationList, {
    AssociationListType,
} from '@/shared/ui/association-list'
import { useCurrentUser } from '../../model/use-current-user'
import { routes } from '@/kernel/routes'
import { ticksToDate } from '@/shared/lib/datetime-converter'

export const MyAccountInfo: React.FC<Props> = ({ className }) => {
    const { t } = useTranslation()
    const { user } = useCurrentUser()

    const items: AssociationListType<'common'> = {
        'common.name': user.name,
        'common.email': user.email,
        'common.telegram': user.telegramUsername || undefined,
        'common.whatsapp': user.whatsAppPhoneNumber || undefined,
        'common.registration-date': ticksToDate(user.createdAtUtc),
    }

    return (
        <ModuleLayout className={className}>
            <div className={s.head}>
                <h3>{t('user.your-account')}</h3>
                <Link to={routes.settings()}>{t('common.edit')}</Link>
            </div>
            <AssociationList items={items} />

            {user?.role === 'lc-user' && (
                <div className={s.actions}>
                    <a
                        href={routes.external.tgPrivateGroup()}
                        target="_blank"
                        rel="noreferrer"
                    >
                        <Button variant="secondary" asChild>
                            {t('common.to-tg-group')}
                        </Button>
                    </a>
                    <Link to={routes.user.topUpBalance()}>
                        <Button asChild>{t('balances.top-up-balance')}</Button>
                    </Link>
                    <a
                        href={routes.external.education()}
                        target="_blank"
                        rel="noreferrer"
                    >
                        <Button variant="secondary" asChild>
                            {t('common.education')}
                        </Button>
                    </a>
                    <a
                        href={routes.external.tradingSignals()}
                        target="_blank"
                        rel="noreferrer"
                    >
                        <Button variant="secondary" asChild>
                            {t('common.trading-signals')}
                        </Button>
                    </a>
                </div>
            )}
        </ModuleLayout>
    )
}

interface Props {
    className?: string
}
