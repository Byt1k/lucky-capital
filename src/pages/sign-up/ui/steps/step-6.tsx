import React, { FormEvent, useState } from 'react'
import s from './index.module.scss'
import Input from '@/shared/ui/input'
import Button from '@/shared/ui/button'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { changeStep, changeRegistrationStatus } from '@/store/slices/auth'
import { signUpAction } from '../../api/sign-up'
import { useTimeZone } from '@/shared/lib/time-zone'
import { useTranslation } from '@/shared/lib/translations'
import { AccountExists } from '@/features/auth'
import classNames from 'classnames'

export const SignUpStep6 = React.memo(() => {
    const { t } = useTranslation()
    const dispatch = useAppDispatch()
    const { formState } = useAppSelector(state => state.auth)
    const { locale } = useAppSelector(state => state.locale)
    const [isPending, setIsPending] = useState(false)
    const { timezone } = useTimeZone()

    const onSubmit = async (e: FormEvent) => {
        e.preventDefault()
        setIsPending(true)

        try {
            await signUpAction({
                ...formState,
                preferredCulture: locale,
                timezoneOffset: timezone,
            })
            dispatch(changeRegistrationStatus('success'))
        } catch (e: any) {
            if (e.status === 409) {
                dispatch(changeRegistrationStatus('error-email-exists'))
            }
        } finally {
            setIsPending(false)
        }
    }

    return (
        <form className={s.wrapper} onSubmit={onSubmit}>
            <h2>{t('auth.registration')}</h2>
            <p className={s.description}>{t('auth.register-confirm')}</p>
            <div className="grid grid-cols-2 gap-[12px] w-full">
                <Input
                    disabled
                    label={t('common.name')}
                    defaultValue={formState.name}
                />
                {formState.telegramUsername && (
                    <Input
                        disabled
                        label={t('common.telegram')}
                        defaultValue={formState.telegramUsername}
                    />
                )}
                {formState.whatsAppPhoneNumber && (
                    <Input
                        disabled
                        label={t('common.whatsapp')}
                        defaultValue={formState.whatsAppPhoneNumber}
                    />
                )}
                <Input
                    disabled
                    label={t('common.email')}
                    defaultValue={formState.email}
                    className={'col-span-2'}
                />
                <Input
                    disabled
                    label={t('common.password')}
                    isPassword
                    className={'col-span-2'}
                    defaultValue={formState.password}
                />
            </div>
            <div className={classNames(s.actions, s.actions_registration)}>
                <Button
                    type="submit"
                    className={s.fullWidth}
                    disabled={isPending}
                >
                    {t('auth.to-register')}
                </Button>
                <Button
                    variant="secondary"
                    onClick={() => dispatch(changeStep(-1))}
                    className={s.fullWidth}
                >
                    {t('common.back')}
                </Button>
            </div>
            <AccountExists />
        </form>
    )
})
