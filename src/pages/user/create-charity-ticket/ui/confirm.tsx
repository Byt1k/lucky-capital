import React, { FormEvent, useTransition } from 'react'
import ModuleLayout from '@/shared/ui/module-layout'
import { FormState } from '../index'
import { createCharityTicket } from '@/entities/charity-ticket'
import { useNavigate } from 'react-router-dom'
import { routes } from '@/kernel/routes'
import { toast } from 'react-toastify'
import { useTranslation } from '@/shared/lib/translations'
import s from '../index.module.scss'
import AssociationList from '@/shared/ui/association-list'
import Button from '@/shared/ui/button'

export const CreateCharityTicketConfirm: React.FC<Props> = ({
    back,
    formState,
}) => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const [isPending, startTransition] = useTransition()

    const onSubmit = (e: FormEvent) => {
        e.preventDefault()

        startTransition(async () => {
            try {
                const { id } = await createCharityTicket({
                    title: formState.title,
                    description: formState.description,
                    requestedAmountInUsd: +formState.requestedAmountInUsd,
                })
                navigate(routes.user.charityTicket({ id }))
                toast.success(t('common.saved'))
            } catch (e: any) {
                toast.error(t('errors.something-went-wrong'))
            }
        })
    }

    return (
        <ModuleLayout className={s.wrapper} asForm onSubmit={onSubmit}>
            <h3>{formState.title}</h3>
            <p>{formState.description}</p>
            <AssociationList
                items={{
                    'common.amount': `$ ${(+formState.requestedAmountInUsd).toMoney()}`,
                }}
            />
            <div className={s.actions}>
                <Button type="submit" disabled={isPending}>
                    {t('common.all-correct')}
                </Button>
                <Button variant="secondary" onClick={back}>
                    {t('common.back')}
                </Button>
            </div>
        </ModuleLayout>
    )
}

interface Props {
    formState: FormState
    back: () => void
}
