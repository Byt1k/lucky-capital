import React, { useState } from 'react'
import s from '../index.module.scss'
import Button from '@/shared/ui/button'
import Popup from '@/shared/ui/popup'
import TelegramForm from './telegram-form'
import { WhatsappForm } from './whatsapp-form'
import { useTranslation } from '@/shared/lib/translations'
import { AccountExists } from '@/features/auth'
import { useAppSelector } from '@/store/hooks'

export const SignUpStep3 = React.memo(() => {
    const { t } = useTranslation()
    const { whatsAppPhoneNumber } = useAppSelector(
        state => state.auth.formState,
    )
    const [isTelegram, setIsTelegram] = useState(!whatsAppPhoneNumber)
    const [openedPopup, setOpenedPopup] = useState(false)

    return (
        <>
            <div className={s.wrapper} key={JSON.stringify(isTelegram)}>
                <h2>{t('auth.registration')}</h2>

                {isTelegram ? (
                    <TelegramForm
                        openWhatsAppForm={() => setIsTelegram(false)}
                        openPopup={() => setOpenedPopup(true)}
                    />
                ) : (
                    <WhatsappForm
                        openTelegramForm={() => setIsTelegram(true)}
                    />
                )}

                <AccountExists />
            </div>
            <Popup
                active={openedPopup}
                setActive={setOpenedPopup}
                title={t('auth.what-is-telegram-title')}
                content={t('auth.what-is-telegram-content')}
                actions={
                    <Button onClick={() => setOpenedPopup(false)}>
                        {t('common.next')}
                    </Button>
                }
            />
        </>
    )
})
