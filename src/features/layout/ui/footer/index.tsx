import React, { useState } from 'react'
import s from './index.module.scss'
import { Link } from 'react-router-dom'
import { socialMediaIcons } from './svgIcons'
import { useNavigation } from '@/shared/lib/navigation'
import Button from '@/shared/ui/button'
import { useTranslation } from '@/shared/lib/translations'
import { routes } from '@/kernel/routes'
import { FooterPopup } from './popup'

export const Footer = () => {
    const { t } = useTranslation()
    const { navigation } = useNavigation()

    const [openedPopup, setOpenedPopup] = useState(false)

    return (
        <>
            <footer className={s.footer}>
                <div className="container">
                    <div className={s.top}>
                        <div>
                            <Link to="/" className={s.logo}>
                                <img src="/logo-white.png" alt="LC" />
                                Lucky <br />
                                Capital
                            </Link>
                            <div className={s.media}>
                                <a
                                    href={routes.external.tikTok()}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={s.item}
                                >
                                    {socialMediaIcons.tikTok}
                                </a>
                                <a
                                    href={routes.external.instagram()}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={s.item}
                                >
                                    {socialMediaIcons.instagram}
                                </a>
                                {/*<button className={s.item}>*/}
                                {/*    {socialMediaIcons.whatsapp}*/}
                                {/*</button>*/}
                                <a
                                    href={routes.external.tgChannel()}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={s.item}
                                >
                                    {socialMediaIcons.telegram}
                                </a>
                            </div>
                        </div>
                        <nav className={s.menu}>
                            {navigation.map((item, index) => (
                                <Link key={index} to={item.link}>
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                        <div className={s.contacts}>
                            {/* <a href="tel:+79911231212">
                                <h4>+7 991 123 12 12</h4>
                            </a>
                            <a href="mailto:LuckyCapital@mail.com">
                                LuckyCapital@mail.com
                            </a>
                            <p>{t('common.any-questions')}</p>
                            <Button variant="secondary" onClick={() => setOpenedPopup(true)}>
                                {t('common.make-request')}
                            </Button> */}
                        </div>
                    </div>
                    <div className={s.bottom}>© 2020 - 2025 «LuckyCapital»</div>
                </div>
            </footer>

            <FooterPopup active={openedPopup} setActive={setOpenedPopup} />
        </>
    )
}
