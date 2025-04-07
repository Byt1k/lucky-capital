import React, { FormEvent, useState } from 'react'
import s from './index.module.scss'
import Input from '@/shared/ui/input'
import Button from '@/shared/ui/button'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { changeFormState, changeStep } from '@/store/slices/auth'
import { useTranslation } from '@/shared/lib/translations'
import { AccountExists } from '@/features/auth'
import { usernameValidationSchema } from '@/entities/user'

export const SignUpStep2 = React.memo(() => {
    const { t } = useTranslation()
    const dispatch = useAppDispatch()
    const { name } = useAppSelector(state => state.auth.formState)
    const [formState, setFormState] = useState(name)
    const [error, setError] = useState<string | null>(null)

    const onSubmit = (e: FormEvent) => {
        e.preventDefault()

        try {
            usernameValidationSchema.parse(formState)
            setError(null)
            dispatch(changeFormState({ name: formState }))
            dispatch(changeStep())
        } catch {
            setError(
                t('errors.string-limits', {
                    name: t('common.name'),
                    min: '2',
                    max: '64',
                }),
            )
        }
    }

    return (
        <form className={s.wrapper} onSubmit={onSubmit}>
            <h2>{t('auth.registration')}</h2>
            <p className={s.description}>{t('auth.register-name')}</p>
            <Input
                value={formState}
                onChange={setFormState}
                label={t('auth.input-name')}
                placeholder={t('common.name')}
                required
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
})
