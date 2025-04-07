import React, { useState } from 'react'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { useTranslation } from '@/shared/lib/translations'
import s from './index.module.scss'
import { routes } from '@/kernel/routes'
import { Link } from 'react-router-dom'
import ModuleLayout from '@/shared/ui/module-layout'
import { CreateSystemTransactionForm } from './ui/form'
import { CreateSystemTransactionConfirm } from './ui/confirm'
import { SystemTransactionType } from '@/entities/transaction'

export interface FormState {
    type: SystemTransactionType
    amountInUsd: string
    createdAtUtc: string | null
    description: string
}

const CreateSystemTransactionPage = () => {
    const { t } = useTranslation()

    const initialState: FormState = {
        type: 'CharityDonation',
        amountInUsd: '',
        createdAtUtc: null,
        description: '',
    }

    const [formState, setFormState] = useState(initialState)
    const [isConfirm, setIsConfirm] = useState(false)

    return (
        <>
            <div className={s.head}>
                <Breadcrumbs
                    items={[
                        <Link to={routes.home()}>{t('navigation.main')}</Link>,
                        <span>
                            {t('transactions.creating-system-transaction')}
                        </span>,
                    ]}
                />
                <h1>{t('transactions.creating-system-transaction')}</h1>
                <p className={s.description}>
                    {t('transactions.creating-system-transaction-description')}
                </p>
            </div>

            <ModuleLayout className={s.wrapper}>
                {!isConfirm ? (
                    <CreateSystemTransactionForm
                        formState={formState}
                        setFormState={setFormState}
                        setIsConfirm={setIsConfirm}
                    />
                ) : (
                    <CreateSystemTransactionConfirm
                        formState={formState}
                        setIsConfirm={setIsConfirm}
                    />
                )}
            </ModuleLayout>
        </>
    )
}

export default CreateSystemTransactionPage
