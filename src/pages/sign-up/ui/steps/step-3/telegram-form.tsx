import React, { FormEvent, useState } from 'react'
import s from '../index.module.scss'
import classNames from 'classnames'
import Input from '@/shared/ui/input'
import Button from '@/shared/ui/button'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { changeFormState } from '@/store/slices/auth'
import { changeStep } from '@/store/slices/auth'
import { useTranslation } from '@/shared/lib/translations'
import { telegramValidationSchema } from '@/entities/user'

export const TelegramForm: React.FC<Props> = ({
    openWhatsAppForm,
    openPopup,
}) => {
    const { t } = useTranslation()
    const dispatch = useAppDispatch()
    const { telegramUsername } = useAppSelector(state => state.auth.formState)

    const [formState, setFormState] = useState(telegramUsername)
    const [error, setError] = useState<string | null>(null)

    const onSubmit = (e: FormEvent) => {
        e.preventDefault()

        try {
            telegramValidationSchema.parse(formState)
            dispatch(
                changeFormState({
                    telegramUsername: formState,
                    whatsAppPhoneNumber: '',
                }),
            )
            dispatch(changeStep())
        } catch (e: any) {
            setError(t('errors.invalid-telegram'))
        }
    }

    return (
        <form onSubmit={onSubmit}>
            <p className={s.description}>{t('auth.register-telegram')}</p>
            <Input
                value={formState}
                onChange={v => setFormState(v)}
                label={t('auth.input-telegram')}
                errorMessage={error}
                placeholder="@ivan"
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
                    className={classNames(s.fullWidth)}
                    style={{ padding: '0 20px' }}
                    onClick={openPopup}
                >
                    {t('auth.what-is-telegram')}
                </Button>
                <Button
                    variant="secondary"
                    className={s.fullWidth}
                    onClick={openWhatsAppForm}
                >
                    {t('auth.no-telegram')}
                </Button>
            </div>
        </form>
    )
}

export default TelegramForm

interface Props {
    openWhatsAppForm: () => void
    openPopup: () => void
}
