import React, { FormEvent, SetStateAction } from 'react'
import Select from '@/shared/ui/select/select'
import Input from '@/shared/ui/input'
import Button from '@/shared/ui/button'
import { useTranslation } from '@/shared/lib/translations'
import { FormState } from '../index'
import { createChangeStateHandler } from '@/shared/lib/change-state-handler'
import { useError } from '@/shared/lib/error'
import s from '../index.module.scss'
import { SystemBalanceType } from '@/entities/balance'
import InputRangeDateTime from '@/shared/ui/datepicker/input-range-datetime'
import InputTime from '@/shared/ui/datepicker/input-time'
import {
    dateToTicksUTC,
    timeToSecondsUTC,
    TICKS_DAY,
} from '@/shared/lib/datetime-converter'
import { z } from 'zod'

const balances: SystemBalanceType[] = ['Profit', 'Income']
export const percentsValidationSchema = z.number().min(0).max(100)

export const GenerateSystemPaymentForm: React.FC<Props> = ({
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
            percentsValidationSchema.parse(+formState.percentsFrom)
        } catch (e) {
            setErrors({
                percentsFrom: t('errors.invalid-percents', { min: '0' }),
            })
            return
        }

        try {
            percentsValidationSchema.parse(+formState.percentsTo)
        } catch (e) {
            setErrors({
                percentsTo: t('errors.invalid-percents', { min: '0' }),
            })
            return
        }

        if (+formState.percentsFrom >= +formState.percentsTo) {
            setErrors({ percentsFrom: t('errors.invalid-input-from') })
            return
        }

        try {
            percentsValidationSchema.parse(+formState.sumOfPercents)
        } catch (e) {
            setErrors({
                sumOfPercents: t('errors.invalid-percents', { min: '0' }),
            })
            return
        }

        const dateFromUtc = dateToTicksUTC(formState.date.startDate)!
        const dateToUtc = dateToTicksUTC(formState.date.endDate, { inclusive: true })!
        const amount = Math.ceil((dateToUtc - dateFromUtc) / TICKS_DAY)

        if (
            +formState.sumOfPercents < +formState.percentsFrom * amount ||
            +formState.sumOfPercents > +formState.percentsTo * amount
        ) {
            setErrors({
                sumOfPercents: t('errors.invalid-payment-percentage-sum'),
            })
            return
        }

        const timeFromUtc = timeToSecondsUTC(formState.timeFrom)!
        const timeToUtc = timeToSecondsUTC(formState.timeTo)!

        if (timeFromUtc >= timeToUtc) {
            setErrors({ timeFrom: t('errors.invalid-input-from') })
            return
        }

        setErrors(null)
        setIsConfirm(true)
    }

    return (
        <form onSubmit={onSubmit} className={s.form}>
            <Select
                label={t('balances.select-balance')}
                options={balances.map(item => ({
                    value: item,
                    label: item,
                }))}
                value={formState.balanceName}
                onChange={v =>
                    changeState('balanceName', v as SystemBalanceType)
                }
            />
            <div className={s.grid}>
                <Input
                    label={t('payments.input-percentage-range')}
                    placeholder={`${t('common.from')} 0.3`}
                    value={formState.percentsFrom}
                    onChange={v => changeState('percentsFrom', v)}
                    type="number"
                    isError={checkFieldError('percentsFrom')}
                    required
                />
                <p>-</p>
                <Input
                    placeholder={`${t('common.to')} 0.6`}
                    value={formState.percentsTo}
                    onChange={v => changeState('percentsTo', v)}
                    type="number"
                    isError={checkFieldError('percentsTo')}
                    required
                />
            </div>
            <Input
                label={t('payments.percentage-sum')}
                placeholder={`${t('payments.input-amount')}, ${t('common.for-example').toLowerCase()} 3.5`}
                value={formState.sumOfPercents}
                onChange={v => changeState('sumOfPercents', v)}
                type="number"
                isError={checkFieldError('sumOfPercents')}
                required
            />
            <InputRangeDateTime
                value={formState.date}
                onChange={v => changeState('date', v)}
                label={`${t('common.select-date-range')} (UTC+0)`}
                minDate={new Date().toString()}
                required
            />
            <div className={s.grid}>
                <InputTime
                    label={`${t('common.select-time-range')} (UTC+0)`}
                    value={formState.timeFrom}
                    onChange={v => changeState('timeFrom', v)}
                    isError={checkFieldError('timeFrom')}
                    required
                />
                <p>-</p>
                <InputTime
                    value={formState.timeTo}
                    onChange={v => changeState('timeTo', v)}
                    isError={checkFieldError('timeTo')}
                    required
                />
            </div>

            {stringifyErrors && (
                <p className={s.errorMessage}>{stringifyErrors}</p>
            )}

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
