import React from 'react'
import s from './index.module.scss'
import { Link } from 'react-router-dom'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { useTranslation } from '@/shared/lib/translations'
import { routes } from '@/kernel/routes'
import Button from '@/shared/ui/button'

const TopUpBalancePage = () => {
    const { t } = useTranslation()

    return (
        <>
            <Breadcrumbs
                items={[
                    <Link to={routes.home()}>{t('navigation.main')}</Link>,
                    <span>{t('balances.top-up-balance')}</span>,
                ]}
            />
            <h1 className={s.title}>{t('balances.top-up-balance')}</h1>

            {t('balances.top-up-description') && (
                <p className={s.description}>{t('balances.top-up-description')}</p>
            )}

            <div className={s.wrapper}>
                <div className={s.item}>
                    <h3>{t('balances.accountant-deposit-title')}</h3>
                    <p>{t('balances.accountant-deposit-text')}</p>
                    <a href={routes.external.tgAccountant()} target="_blank" rel="noreferrer">
                        <Button asChild>{t('common.select')}</Button>
                    </a>
                </div>
                <div className={s.item}>
                    <h3>{t('balances.manual-deposit-title')}</h3>
                    <p>{t('balances.manual-deposit-text')}</p>
                    <Link to={routes.user.manualTopUpBalance()}>
                        <Button asChild>{t('common.select')}</Button>
                    </Link>
                </div>
            </div>
        </>
    )
}

export default TopUpBalancePage
