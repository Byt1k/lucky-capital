import React, { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { routes } from '@/kernel/routes'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { useTranslation } from '@/shared/lib/translations'
import s from './index.module.scss'
import { CreateCharityTicketForm } from './ui/form'
import { CreateCharityTicketConfirm } from './ui/confirm'
import { canCreateCharityTicket } from '@/entities/charity-ticket'
import Preloader from '@/shared/ui/preloader'

export interface FormState {
    title: string
    description: string
    requestedAmountInUsd: string
}

const CreateCharityTicketPage = () => {
    const { t } = useTranslation()
    const [canCreate, setCanCreate] = useState<boolean>()
    const [isConfirm, setIsConfirm] = useState(false)

    const [formState, setFormState] = useState<FormState>({
        title: '',
        description: '',
        requestedAmountInUsd: '',
    })

    useEffect(() => {
        canCreateCharityTicket()
            .then(res => setCanCreate(res.canCreate))
            .catch(() => setCanCreate(false))
    }, [])

    if (canCreate === undefined) {
        return <Preloader />
    }

    if (!canCreate) {
        return <Navigate to={routes.user.charity()} />
    }

    return (
        <>
            <div className={s.head}>
                <Breadcrumbs
                    items={[
                        <Link to={routes.user.charity()}>
                            {t('navigation.charity')}
                        </Link>,
                        <span>{t('common.creating-ticket')}</span>,
                    ]}
                />
                <h1>{t('charity.take-part')}</h1>
                <p className={s.description}>
                    {isConfirm
                        ? t('charity.confirm')
                        : t('charity.charity-description')}
                </p>
            </div>
            {!isConfirm ? (
                <CreateCharityTicketForm
                    formState={formState}
                    setFormState={setFormState}
                    confirm={() => setIsConfirm(true)}
                />
            ) : (
                <CreateCharityTicketConfirm
                    formState={formState}
                    back={() => setIsConfirm(false)}
                />
            )}
        </>
    )
}

export default CreateCharityTicketPage
