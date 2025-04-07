import React, { FormEvent, useState } from 'react'
import s from '../index.module.scss'
import Alert from '@/shared/ui/alert'
import Input from '@/shared/ui/input'
import Button from '@/shared/ui/button'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { changeFormState, changeStep } from '@/store/slices/auth'
import { useTranslation } from '@/shared/lib/translations'
import { emailValidationSchema } from '@/entities/user'
import { AccountExists } from '@/features/auth'

export const EmailForm: React.FC<Props> = ({ confirm }) => {
    const { t } = useTranslation()
    const dispatch = useAppDispatch()
    const { email } = useAppSelector(state => state.auth.formState)

    const [formState, setFormState] = useState(email)
    const [error, setError] = useState<string | null>(null)

    const onSubmit = (e: FormEvent) => {
        e.preventDefault()

        try {
            emailValidationSchema.parse(formState)
            setError(null)
            dispatch(changeFormState({ email: formState }))
            confirm()
        } catch {
            setError(t('errors.invalid-email'))
        }
    }

    return (
        <form onSubmit={onSubmit}>
            <h2 className="text-center">{t('auth.registration')}</h2>
            <p className={s.description}>{t('auth.register-email')}</p>
            <Alert
                content={t('warnings.correct-email')}
                className={s.alert}
                variant="warning"
            />
            <Input
                value={formState}
                onChange={v => setFormState(v.toLocaleLowerCase())}
                label={t('auth.input-email')}
                placeholder="user@gmail.com"
                isError={!!error}
                errorMessage={error}
            />
            <div className={s.actions}>
                <Button
                    variant="secondary"
                    onClick={() => dispatch(changeStep(-1))}
                >
                    {t('common.back')}
                </Button>
                <Button type="submit" disabled={!formState}>
                    {t('common.next')}
                </Button>
            </div>
            <AccountExists />
        </form>
    )
}

interface Props {
    confirm: () => void
}
