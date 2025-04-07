import React, { FormEvent, SetStateAction } from 'react'
import InputDateTime from '@/shared/ui/datepicker/input-datetime'
import Textarea from '@/shared/ui/textarea'
import Select from '@/shared/ui/select/select'
import Input from '@/shared/ui/input'
import Button from '@/shared/ui/button'
import { useTranslation, ValidKeyPairs } from '@/shared/lib/translations'
import { z } from 'zod'
import { FormState } from '../index'
import { createChangeStateHandler } from '@/shared/lib/change-state-handler'
import { useError } from '@/shared/lib/error'
import s from '../index.module.scss'
import { SystemTransactionType } from '@/entities/transaction'

const amountValidationSchema = z.number().positive()

const systemTransactionTypes: Record<
    SystemTransactionType,
    ValidKeyPairs<'system-transaction-types'>
> = {
    CharityDonation: 'system-transaction-types.CharityDonation',
    OwnerWithdrawal: 'system-transaction-types.OwnerWithdrawal',
}

export const CreateSystemTransactionForm: React.FC<Props> = ({
    formState,
    setFormState,
    setIsConfirm,
}) => {
    const { t } = useTranslation()
    const changeState = createChangeStateHandler(setFormState)
    const { setErrors, checkFieldError, stringifyErrors } =
        useError<FormState>()

    const onSubmit = (e: FormEvent) => {
        e.preventDefault()

        try {
            amountValidationSchema.parse(+formState.amountInUsd)
            setErrors(null)
            setIsConfirm(true)
        } catch {
            setErrors({ amountInUsd: t('errors.invalid-amount') })
        }
    }

    return (
        <form onSubmit={onSubmit} className={s.form}>
            <Select
                label={t('transactions.transaction-type')}
                options={Object.entries(systemTransactionTypes).map(
                    ([name, keys]) => ({
                        value: name,
                        label: t(keys),
                    }),
                )}
                value={formState.type}
                onChange={v => changeState('type', v as SystemTransactionType)}
            />
            <InputDateTime
                label={`${t('common.datetime')} (UTC+0)`}
                value={formState.createdAtUtc}
                onChange={v => changeState('createdAtUtc', v)}
                showTime
                maxDate={new Date().toString()}
                required
            />
            <Input
                label={`${t('transactions.transaction-amount')}, $`}
                value={formState.amountInUsd}
                onChange={v => changeState('amountInUsd', v)}
                type="number"
                isError={checkFieldError('amountInUsd')}
                required
            />
            <Textarea
                label={t('common.description')}
                value={formState.description}
                onChange={v => changeState('description', v)}
                errorMessage={stringifyErrors}
            />
            <Button type="submit" className="max-w-max">
                {t('common.create')}
            </Button>
        </form>
    )
}

interface Props {
    formState: FormState
    setFormState: React.Dispatch<SetStateAction<FormState>>
    setIsConfirm: (v: boolean) => void
}
