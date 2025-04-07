import React from 'react'
import s from './index.module.scss'
import { SelectLocale } from '../select-locale'
import { useCurrentUser } from '@/entities/user'
import { Navigate } from 'react-router-dom'
import { routes } from '@/kernel/routes'

export const AuthLayout: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const { user } = useCurrentUser()

    if (user) {
        return <Navigate to={routes.home()} replace />
    }

    return (
        <div className="container flex items-center justify-center min-h-screen">
            <div className={s.wrapper}>
                <SelectLocale className={s.selectLocale} />

                <div className={s.logo}>
                    <img src="/logo.png" alt="LC" />
                    Lucky Capital
                </div>

                {children}
            </div>
        </div>
    )
}
