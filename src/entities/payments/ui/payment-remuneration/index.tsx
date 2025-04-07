import ModuleLayout from '@/shared/ui/module-layout'
import { useTranslation } from '@/shared/lib/translations'
import Select, { SelectOptionType } from '@/shared/ui/select/select'
import {
    createSystemPayment,
    percentsValidationSchema,
} from '../../api/create-system-payment'
import Input from '@/shared/ui/input'
import React, { FormEvent, useRef, useState } from 'react'
import { createChangeStateHandler } from '@/shared/lib/change-state-handler'
import { useError } from '@/shared/lib/error'
import Button from '@/shared/ui/button'
import { toast } from 'react-toastify'
import { SystemBalanceType } from '@/entities/balance'
import { useSystemPaymentsEmitter } from '../../model/system-payments-emitter'
import PopupConfirm from '@/shared/ui/popup-confirm'

interface FormState {
    balanceName: SystemBalanceType
    percents: string
}

export const PaymentRemuneration: React.FC<Props> = ({ balancesOptions }) => {
    const { t } = useTranslation()
    const { emit } = useSystemPaymentsEmitter()

    const popupConfirmChild = useRef<HTMLDivElement>(null)

    const initialState: FormState = {
        balanceName: 'Income',
        percents: '',
    }

    const [formState, setFormState] = useState(initialState)
    const changeState = createChangeStateHandler(setFormState)

    const { stringifyErrors, setErrors, checkFieldError } =
        useError<FormState>()

    const onSubmit = (e: FormEvent) => {
        e.preventDefault()

        try {
            percentsValidationSchema.parse(+formState.percents)
            setErrors(null)
            popupConfirmChild.current?.click()
        } catch {
            setErrors({
                percents: t('errors.invalid-percents', { min: '-100' }),
            })
        }
    }

    const confirm = async () => {

        try {
            await createSystemPayment({
                balanceName: formState.balanceName,
                percents: +formState.percents,
            })

            emit(formState.balanceName)

            setErrors(null)
            setFormState(initialState)
            toast.success(t('common.saved'))
        } catch {
            setErrors({ common: t('errors.something-went-wrong') })
        }
    }

    return (
        <>
            <ModuleLayout asForm onSubmit={onSubmit}>
                <h3>{t('payments.payment-remuneration')}</h3>
                <Select
                    label={t('balances.select-balance')}
                    options={balancesOptions}
                    value={formState.balanceName}
                    onChange={v =>
                        changeState('balanceName', v as SystemBalanceType)
                    }
                />
                <Input
                    label={`${t('payments.input-amount')}, %`}
                    type="number"
                    value={formState.percents}
                    onChange={v => changeState('percents', v)}
                    isError={checkFieldError('percents')}
                    errorMessage={stringifyErrors}
                    required
                />
                <Button type="submit" className="max-w-max">
                    {t('payments.pay-out')}
                </Button>
            </ModuleLayout>

            <PopupConfirm
                title={t('common.confirm-form-data')}
                description={t('payments.confirm-payment-text', {
                    balance: formState.balanceName,
                    percents: formState.percents,
                })}
                onOk={confirm}
            >
                <div ref={popupConfirmChild} hidden />
            </PopupConfirm>
        </>
    )
}

interface Props {
    balancesOptions: SelectOptionType[]
}
