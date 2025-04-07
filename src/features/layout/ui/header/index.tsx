import React, { useEffect, useState } from 'react'
import s from './index.module.scss'
import { Link, useLocation } from 'react-router-dom'
import classNames from 'classnames'
import { Navigation } from './navigation'
import { SelectLocale } from './select-locale'
import { UserProfile } from './profile'

export const Header: React.FC = () => {
    const [activeMobileMenu, setActiveMobileMenu] = useState(false)
    const { pathname } = useLocation()

    useEffect(() => {
        if (activeMobileMenu) {
            setActiveMobileMenu(false)
        }
    }, [pathname])

    useEffect(() => {
        activeMobileMenu
            ? (document.body.className = 'h-screen')
            : (document.body.className = '')

        return () => {
            document.body.className = ''
        }
    }, [activeMobileMenu])

    return (
        <>
            <header className={s.header}>
                <div className={classNames('container', s.wrapper)}>
                    <Link to="/" className={s.logo}>
                        <img src="/logo.png" alt="LC" />
                        Lucky <br />
                        Capital
                    </Link>
                    <Navigation className={s.navigation} />
                    <SelectLocale />
                    <UserProfile className={s.profile} />
                    <button
                        className={classNames(s.burger, {
                            [s.active]: activeMobileMenu,
                        })}
                        onClick={() => setActiveMobileMenu(prev => !prev)}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
            </header>
            <div
                className={classNames(s.mobileMenu, {
                    [s.active]: activeMobileMenu,
                })}
            >
                <UserProfile className={s.profile} />
                <Navigation className={s.navigation} />
            </div>
        </>
    )
}
