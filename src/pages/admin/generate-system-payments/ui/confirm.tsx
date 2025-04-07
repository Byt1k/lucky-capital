import React, { FormEvent, useTransition } from 'react'
import { FormState } from '../index'
import s from '../index.module.scss'
import AssociationList, {
    AssociationListType,
} from '@/shared/ui/association-list'
import { useTranslation } from '@/shared/lib/translations'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { routes } from '@/kernel/routes'
import Button from '@/shared/ui/button'
import { dateToTicksUTC, timeToSecondsUTC, ticksToDate } from '@/shared/lib/datetime-converter'
import { generateSystemPayment } from '@/entities/payments'

export const GenerateSystemPaymentsConfirm: React.FC<Props> = ({
    formState,
    setIsConfirm,
}) => {
    const { t } = useTranslation()
    const navigate = useNavigate()

    const [isPending, startTransition] = useTransition()

    const onSubmit = (e: FormEvent) => {
        e.preventDefault()

        startTransition(async () => {
            try {
                await generateSystemPayment({
                    balanceName: formState.balanceName,
                    percentsFrom: +formState.percentsFrom,
                    percentsTo: +formState.percentsTo,
                    sumOfPercents: +formState.sumOfPercents,
                    dateFromUtc: dateToTicksUTC(formState.date.startDate)!,
                    dateToUtc: dateToTicksUTC(formState.date.endDate)!,
                    timeFromUtc: timeToSecondsUTC(formState.timeFrom)!,
                    timeToUtc: timeToSecondsUTC(formState.timeTo)!,
                })
                navigate(routes.home())
                toast.success(t('common.saved'))
            } catch {
                toast.error(t('errors.something-went-wrong'))
            }
        })
    }

    const items: AssociationListType<'payments'> = {
        'payments.balance-type': formState.balanceName,
        'payments.percentage-range': t('common.value-from-to', {
            from: formState.percentsFrom,
            to: formState.percentsTo,
        }),
        'payments.percentage-sum': formState.sumOfPercents,
        'payments.date-range': `${ticksToDate(dateToTicksUTC(formState.date.startDate)!)} - ${ticksToDate(dateToTicksUTC(formState.date.endDate)!)}`,
        'payments.time-range': `${new Date(formState.timeFrom!).toLocaleTimeString()} - ${new Date(formState.timeTo!).toLocaleTimeString()}`,
    }

    return (
        <form onSubmit={onSubmit} className={s.confirmWrapper}>
            <h3>{t('common.confirm-form-data')}</h3>
            <AssociationList items={items} />
            <div className={s.actions}>
                <Button type="submit" disabled={isPending}>
                    {t('common.all-correct')}
                </Button>
                <Button variant="secondary" onClick={() => setIsConfirm(false)}>
                    {t('common.edit')}
                </Button>
            </div>
        </form>
    )
}

interface Props {
    formState: FormState
    setIsConfirm: (v: boolean) => void
}
