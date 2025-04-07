import React, { FormEvent, useState } from 'react'
import s from '../index.module.scss'
import Input from '@/shared/ui/input'
import Button from '@/shared/ui/button'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { changeFormState, changeStep } from '@/store/slices/auth'
import { useTranslation } from '@/shared/lib/translations'
import { phoneNumberValidationSchema } from '@/entities/user'

export const WhatsappForm: React.FC<Props> = ({ openTelegramForm }) => {
    const { t } = useTranslation()
    const dispatch = useAppDispatch()
    const { whatsAppPhoneNumber } = useAppSelector(
        state => state.auth.formState,
    )
    const [formState, setFormState] = useState(whatsAppPhoneNumber)
    const [error, setError] = useState<string | null>(null)

    const onSubmit = (e: FormEvent) => {
        e.preventDefault()

        try {
            phoneNumberValidationSchema.parse(formState)
            setError(null)
            dispatch(
                changeFormState({
                    whatsAppPhoneNumber: formState,
                    telegramUsername: '',
                }),
            )
            dispatch(changeStep())
        } catch (e) {
            console.log(e, formState)
            setError(t('errors.invalid-phone-number'))
        }
    }

    return (
        <form onSubmit={onSubmit}>
            <p className={s.description}>{t('auth.register-whatsapp')}</p>
            <Input
                value={formState}
                onChange={setFormState}
                label={t('auth.input-whatsapp')}
                placeholder="+7 991 123 12 12"
                type="tel"
                isError={!!error}
                errorMessage={error}
                required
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
                <Button
                    variant="secondary"
                    className={s.fullWidth}
                    onClick={openTelegramForm}
                >
                    {t('auth.no-whatsapp')}
                </Button>
            </div>
        </form>
    )
}

interface Props {
    openTelegramForm: () => void
}
