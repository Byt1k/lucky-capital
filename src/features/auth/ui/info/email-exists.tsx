import React from 'react'
import s from './index.module.scss'
import Input from '@/shared/ui/input'
import Button from '@/shared/ui/button'
import { useAppDispatch } from '@/store/hooks'
import { changeStep, changeRegistrationStatus } from '@/store/slices/auth'
import { useAppSelector } from '@/store/hooks'
import { useTranslation } from '@/shared/lib/translations'
import { useKeycloak } from '@react-keycloak/web'
import { useLocalization } from '@/shared/lib/localization'

export const EmailExistsInfo: React.FC = () => {
    const { t } = useTranslation()
    const { shortLocale: locale } = useLocalization()
    const { keycloak } = useKeycloak()
    const dispatch = useAppDispatch()
    const { email } = useAppSelector(state => state.auth.formState)

    return (
        <div className={s.wrapper}>
            <h2>{t('errors.email-exists-title')}</h2>
            <p className={s.description}>{t('errors.email-exists-content')}</p>
            <Input defaultValue={email} readOnly />
            <div className={s.actions}>
                <Button
                    variant="secondary"
                    onClick={() => {
                        dispatch(changeStep(-2))
                        dispatch(changeRegistrationStatus('pending'))
                    }}
                >
                    {t('common.edit')}
                </Button>
                <Button onClick={() => keycloak.login({ locale })}>
                    {t('auth.to-login')}
                </Button>
            </div>
        </div>
    )
}
