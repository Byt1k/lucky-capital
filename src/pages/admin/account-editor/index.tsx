import React, { useEffect, useMemo, useState } from 'react'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { useTranslation } from '@/shared/lib/translations'
import s from './index.module.scss'
import { routes } from '@/kernel/routes'
import { Link, useSearchParams } from 'react-router-dom'
import ModuleLayout from '@/shared/ui/module-layout'
import { UserEntity } from '@/entities/user'
import { getAccountsItem } from '@/entities/user'
import { AccountEditorForm } from './ui/form'
import Preloader from '@/shared/ui/preloader'

const AccountEditorPage = () => {
    const { t } = useTranslation()
    const [searchParams] = useSearchParams()

    const [user, setUser] = useState<UserEntity | null>(null)
    const [isUserNotFound, setIsUserNotFound] = useState(false)
    const [isPending, setIsPending] = useState(true)

    useEffect(() => {
        setIsPending(true)
        const userId = searchParams.get('id')

        if (userId) {
            getAccountsItem(userId)
                .then(res => {
                    setUser(res)
                    setIsUserNotFound(false)
                })
                .catch(() => {
                    setUser(null)
                    setIsUserNotFound(true)
                })
                .finally(() => setIsPending(false))
        } else {
            setIsPending(false)
        }
    }, [searchParams])

    const breadcrumbs = useMemo((): React.ReactNode[] => {
        const res = [
            <Link to={routes.admin.accounts()}>
                {t('navigation.accounts')}
            </Link>,
        ]

        if (!user) {
            res.push(<span>{t('user.creating-user')}</span>)
        } else {
            res.push(
                <Link to={routes.admin.accountsItem({ id: user.id })}>
                    {t('user.account-info')}
                </Link>,
            )
            res.push(<span>{t('user.updating-user')}</span>)
        }

        return res
    }, [t, user])

    if (isPending) {
        return <Preloader />
    }

    if (isUserNotFound) {
        return t('user.account-not-found')
    }

    return (
        <>
            <div className={s.head}>
                <Breadcrumbs items={breadcrumbs} />
                <h1 className={s.title}>
                    {t(`user.${user ? 'updating' : 'creating'}-user`)}
                </h1>
                {/*<p className={s.description}>{t('user.editor-description')}</p>*/}
            </div>

            <ModuleLayout className={s.wrapper}>
                <AccountEditorForm user={user} />
            </ModuleLayout>
        </>
    )
}

export default AccountEditorPage
