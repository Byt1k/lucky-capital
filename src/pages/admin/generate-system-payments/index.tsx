import React, { useState } from 'react'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { useTranslation } from '@/shared/lib/translations'
import s from './index.module.scss'
import { routes } from '@/kernel/routes'
import { Link } from 'react-router-dom'
import ModuleLayout from '@/shared/ui/module-layout'
import { SystemBalanceType } from '@/entities/balance'
import { GenerateSystemPaymentForm } from './ui/form'
import { GenerateSystemPaymentsConfirm } from './ui/confirm'
import { RangeDateTimeValue } from '@/shared/ui/datepicker/input-range-datetime'

export interface FormState {
    balanceName: SystemBalanceType
    percentsFrom: string
    percentsTo: string
    sumOfPercents: string
    date: RangeDateTimeValue
    timeFrom: string | null
    timeTo: string | null
}

const CreateSystemPaymentPage = () => {
    const { t } = useTranslation()

    const initialState: FormState = {
        balanceName: 'Profit',
        percentsFrom: '',
        percentsTo: '',
        sumOfPercents: '',
        date: {
            startDate: null,
            endDate: null,
        },
        timeFrom: null,
        timeTo: null,
    }

    const [formState, setFormState] = useState(initialState)
    const [isConfirm, setIsConfirm] = useState(false)

    return (
        <>
            <div className={s.head}>
                <Breadcrumbs
                    items={[
                        <Link to={routes.home()}>{t('navigation.main')}</Link>,
                        <span>{t('payments.create-system-payment')}</span>,
                    ]}
                />
                <h1>{t('payments.create-system-payment')}</h1>
                <p className={s.description}>
                    {t('transactions.generate-system-payments-description')}
                </p>
            </div>

            <ModuleLayout className={s.wrapper}>
                {!isConfirm ? (
                    <GenerateSystemPaymentForm
                        formState={formState}
                        setFormState={setFormState}
                        setIsConfirm={setIsConfirm}
                    />
                ) : (
                    <GenerateSystemPaymentsConfirm
                        formState={formState}
                        setIsConfirm={setIsConfirm}
                    />
                )}
            </ModuleLayout>
        </>
    )
}

export default CreateSystemPaymentPage
