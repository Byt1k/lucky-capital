import React, { FormEvent, SetStateAction, useCallback } from 'react'
import s from '../index.module.scss'
import ModuleLayout from '@/shared/ui/module-layout'
import { useTranslation } from '@/shared/lib/translations'
import Input from '@/shared/ui/input'
import Textarea from '@/shared/ui/textarea'
import Button from '@/shared/ui/button'
import { FormState } from '../index'
import { createChangeStateHandler } from '@/shared/lib/change-state-handler'
import { useError } from '@/shared/lib/error'

export const CreateCharityTicketForm: React.FC<Props> = ({
    formState,
    setFormState,
    confirm,
}) => {
    const { t } = useTranslation()

    const changeFormState = useCallback(
        createChangeStateHandler(setFormState),
        [],
    )
    const { setErrors, checkFieldError, stringifyErrors } =
        useError<FormState>()

    const onSubmit = (e: FormEvent) => {
        e.preventDefault()

        if (+formState.requestedAmountInUsd <= 0) {
            setErrors({ requestedAmountInUsd: t('errors.invalid-amount') })
            return
        }

        setErrors(null)
        confirm()
    }

    return (
        <ModuleLayout className={s.wrapper} asForm onSubmit={onSubmit}>
            <h3>{t('withdrawals.creating-new-ticket')}</h3>
            <Input
                label={t('charity.input-request-title')}
                value={formState.title}
                onChange={v => changeFormState('title', v)}
                required
                maxLength={128}
            />
            <Textarea
                label={t('charity.input-request-description')}
                value={formState.description}
                onChange={v => changeFormState('description', v)}
                required
                maxLength={2048}
            />
            <Input
                type="number"
                label={t('charity.input-amount')}
                value={formState.requestedAmountInUsd}
                onChange={v => changeFormState('requestedAmountInUsd', v)}
                required
                isError={checkFieldError('requestedAmountInUsd')}
                errorMessage={stringifyErrors}
            />
            <Button type="submit" className="max-w-max">
                {t('common.create-ticket')}
            </Button>
        </ModuleLayout>
    )
}

interface Props {
    formState: FormState
    setFormState: React.Dispatch<SetStateAction<FormState>>
    confirm: () => void
}
