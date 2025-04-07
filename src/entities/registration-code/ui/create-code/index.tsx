import React, { FormEvent, useCallback, useState, useTransition } from 'react'
import { useTranslation } from '@/shared/lib/translations'
import ModuleLayout from '@/shared/ui/module-layout'
import Input from '@/shared/ui/input'
import Button from '@/shared/ui/button'
import InputDateTime from '@/shared/ui/datepicker/input-datetime'
import { createChangeStateHandler } from '@/shared/lib/change-state-handler'
import { useError } from '@/shared/lib/error'
import { dateToTicksUTC } from '@/shared/lib/datetime-converter'
import { createRegisterCode } from '../../api/create-code'
import { codeValidationSchema } from '../../model/domain'
import { toast } from 'react-toastify'

interface FormState {
    code: string
    expiredAt: string | null
}

export const CreateCodeModule: React.FC<Props> = ({ updateList }) => {
    const { t } = useTranslation()
    const [formState, setFormState] = useState<FormState>({
        code: '',
        expiredAt: null,
    })
    const changeState = useCallback(createChangeStateHandler(setFormState), [])
    const { stringifyErrors, checkFieldError, setErrors } =
        useError<FormState>()

    const [isPending, startTransition] = useTransition()

    const onSubmit = (e: FormEvent) => {
        e.preventDefault()

        try {
            codeValidationSchema.parse(formState.code)
            setErrors(null)
        } catch (e) {
            setErrors({
                code: t('errors.string-limits', {
                    min: '2',
                    max: '32',
                }),
            })
            return
        }

        startTransition(async () => {
            try {
                await createRegisterCode({
                    code: formState.code,
                    endDateAtUtc: dateToTicksUTC(formState.expiredAt, { inclusive: true }),
                })
                updateList?.()
                setErrors(null)
                setFormState({ code: '', expiredAt: null })
                toast.success(t('common.saved'))
            } catch (e: any) {
                setErrors({ code: t('errors.register-code-exists') })
            }
        })
    }

    return (
        <ModuleLayout asForm onSubmit={onSubmit}>
            <h3>{t('register-codes.creating-code')}</h3>
            <Input
                label={t('register-codes.input-code')}
                placeholder="1234"
                value={formState.code}
                onChange={v => changeState('code', v)}
                required
                isError={checkFieldError('code')}
            />
            <InputDateTime
                label={`${t('common.validity-period')} (UTC+0)`}
                value={formState.expiredAt}
                onChange={v => changeState('expiredAt', v)}
                minDate={new Date().toString()}
                errorMessage={stringifyErrors}
            />

            <Button type="submit" className="max-w-max" disabled={isPending}>
                {t('common.create')}
            </Button>
        </ModuleLayout>
    )
}

interface Props {
    updateList?: () => void
}
