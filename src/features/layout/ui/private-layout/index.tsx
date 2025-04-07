import React from 'react'
import { Header } from '../header'
import { Footer } from '../footer'
import s from './index.module.scss'
import classNames from 'classnames'
import { useCurrentUser } from '@/entities/user'
import { Outlet } from 'react-router-dom'
import { useKeycloak } from '@react-keycloak/web'
import { keycloak } from '@/kernel/keycloak'

export const PrivateLayout: React.FC<Props> = ({ className }) => {
    const { user } = useCurrentUser()
    const {
        keycloak: { authenticated },
    } = useKeycloak()

    if (!user || !authenticated) {
        keycloak.login()
        return
    }

    return (
        <div className={s.root}>
            <Header />
            <div className={classNames('container', s.content, className)}>
                <Outlet />
            </div>
            <Footer />
        </div>
    )
}

interface Props {
    className?: string
}
