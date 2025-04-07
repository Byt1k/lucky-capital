import React, { FormEvent, useState } from 'react'
import s from './index.module.scss'
import Input from '@/shared/ui/input'
import Button from '@/shared/ui/button'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { changeStep, changeFormState } from '@/store/slices/auth'
import { useTranslation } from '@/shared/lib/translations'
import { AccountExists } from '@/features/auth'

export const SignUpStep5 = React.memo(() => {
    const { t } = useTranslation()
    const dispatch = useAppDispatch()
    const { password } = useAppSelector(state => state.auth.formState)
    const [password1, setPassword1] = useState(password)
    const [password2, setPassword2] = useState(password)
    const [error, setError] = useState<string | null>(null)

    const onSubmit = (e: FormEvent) => {
        e.preventDefault()

        if (password1 === password2) {
            setError(null)
            dispatch(changeFormState({ password: password1 }))
            dispatch(changeStep())
        } else {
            setError(t('errors.passwords-not-match'))
        }
    }

    return (
        <form className={s.wrapper} onSubmit={onSubmit}>
            <h2>{t('auth.registration')}</h2>
            <p className={s.description}>{t('auth.register-password')}</p>
            <div className="flex flex-col gap-[12px] w-full">
                <Input
                    value={password1}
                    onChange={setPassword1}
                    label={t('auth.input-password')}
                    isError={error !== null}
                    isPassword
                />
                <Input
                    value={password2}
                    onChange={setPassword2}
                    label={t('auth.input-password-confirm')}
                    errorMessage={error}
                    isPassword
                />
            </div>
            <div className={s.actions}>
                <Button
                    variant="secondary"
                    onClick={() => dispatch(changeStep(-1))}
                >
                    {t('common.back')}
                </Button>
                <Button type="submit" disabled={!password1 || !password2}>
                    {t('common.next')}
                </Button>
            </div>
            <AccountExists />
        </form>
    )
})
