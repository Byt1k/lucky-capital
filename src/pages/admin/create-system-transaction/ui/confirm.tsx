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
import { createSystemTransaction } from '@/entities/transaction'
import { dateToTicksUTC, ticksToDate } from '@/shared/lib/datetime-converter'

export const CreateSystemTransactionConfirm: React.FC<Props> = ({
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
                await createSystemTransaction({
                    type: formState.type,
                    amountInUsd: +formState.amountInUsd,
                    createdAtUtc: dateToTicksUTC(formState.createdAtUtc)!,
                    description: formState.description,
                })
                navigate(routes.home())
                toast.success(t('common.saved'))
            } catch {
                toast.error(t('errors.something-went-wrong'))
            }
        })
    }

    const items: AssociationListType<'transactions'> = {
        'transactions.transaction-type': t(
            `system-transaction-types.${formState.type}`,
        ),
        'transactions.datetime': ticksToDate(dateToTicksUTC(formState.createdAtUtc)!),
        'transactions.transaction-amount': `$ ${(+formState.amountInUsd).toMoney()}`,
    }

    const longItems: AssociationListType<'common'> = {
        'common.description': formState.description,
    }

    return (
        <form onSubmit={onSubmit} className={s.confirmWrapper}>
            <h3>{t('common.confirm-form-data')}</h3>
            <AssociationList items={items} longItems={longItems} />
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
