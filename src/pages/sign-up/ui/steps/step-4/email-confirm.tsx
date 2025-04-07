import React from 'react'
import s from '../index.module.scss'
import Input from '@/shared/ui/input'
import Button from '@/shared/ui/button'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { changeStep } from '@/store/slices/auth'
import { useTranslation } from '@/shared/lib/translations'

export const EmailConfirm: React.FC<Props> = ({ backToForm }) => {
    const { t } = useTranslation()
    const dispatch = useAppDispatch()
    const { email } = useAppSelector(state => state.auth.formState)

    return (
        <>
            <h2>{t('auth.confirm-email-title')}</h2>
            <p className={s.description}>{t('auth.confirm-email-content')}</p>
            <Input type="email" defaultValue={email} readOnly />
            <div className={s.actions}>
                <Button variant="secondary" onClick={backToForm}>
                    {t('common.back')}
                </Button>
                <Button onClick={() => dispatch(changeStep())}>
                    {t('common.next')}
                </Button>
            </div>
        </>
    )
}

interface Props {
    backToForm: () => void
}
