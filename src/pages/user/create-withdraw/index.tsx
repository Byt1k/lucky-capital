import React, {
    FormEvent,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { routes } from '@/kernel/routes'
import { useCurrentUser } from '@/entities/user'
import { BalanceType } from '@/entities/balance'
import { PaymentDetail, getPaymentDetailsList } from '@/entities/payment-detail'
import { createWithdrawTicket } from '@/entities/withdrawal-ticket'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { createChangeStateHandler } from '@/shared/lib/change-state-handler'
import { useTranslation } from '@/shared/lib/translations'
import Select, { SelectOptionType } from '@/shared/ui/select/select'
import Button from '@/shared/ui/button'
import Input from '@/shared/ui/input'
import s from './index.module.scss'
import { useError } from '@/shared/lib/error'
import ModuleLayout from '@/shared/ui/module-layout'
import Popup from '@/shared/ui/popup'
import { UserEntity } from '@/entities/user'

interface FormState {
    balance: BalanceType | null
    paymentDetail: PaymentDetail | null
    amountInUsd: number
}

const balances: BalanceType[] = ['Income', 'Classic', 'Referral', 'Profit']
const MIN_WITHDRAWAL_AMOUNT = 30

const CreateWithdrawPage = () => {
    const navigate = useNavigate()
    const { t } = useTranslation()
    const { user } = useCurrentUser()

    const [formState, setFormState] = useState<FormState>({
        amountInUsd: 0,
        balance: null,
        paymentDetail: null,
    })
    const [isPending, setIsPending] = useState(false)

    const changeFormState = useCallback(
        createChangeStateHandler(setFormState),
        [],
    )
    const { setErrors, checkFieldError, stringifyErrors } =
        useError<FormState>()

    const [noPaymentDetails, setNoPaymentDetails] = useState(false)

    useEffect(() => {
        getPaymentDetailsList()
            .then(res => {
                setPaymentsDetails(res)
                setNoPaymentDetails(!res.length)
            })
            .catch(() => {
                setPaymentsDetails([])
                setNoPaymentDetails(true)
            })
    }, [])

    const balancesOptions = useMemo(
        (): SelectOptionType[] =>
            balances.map(item => ({
                value: item,
                label: item,
            })),
        [],
    )

    const [paymentsDetails, setPaymentsDetails] = useState<PaymentDetail[]>([])

    const handleAmountChange = (value: string) => {
        // Only allow integer values by removing any decimal part
        const integerValue = parseInt(value, 10);
        changeFormState('amountInUsd', isNaN(integerValue) ? 0 : integerValue);
    }

    const getIntegerMaxValue = (balance: number) => {
        // Get only the integer part of the available balance
        return Math.floor(balance);
    }

    const onSubmit = async (e: FormEvent) => {
        e.preventDefault()

        if (!formState.paymentDetail) {
            setErrors({ paymentDetail: t('errors.no-payment-details') })
            return
        }

        if (formState.amountInUsd < MIN_WITHDRAWAL_AMOUNT) {
            setErrors({ amountInUsd: t('errors.invalid-min-amount', { min: String(MIN_WITHDRAWAL_AMOUNT) }) })
            return
        }

        setIsPending(true)

        try {
            const { id } = await createWithdrawTicket({
                amountInUsd: formState.amountInUsd,
                withdrawCurrency: formState.paymentDetail.currency,
                withdrawMethod: formState.paymentDetail.type,
                withdrawToDetails: formState.paymentDetail.details,
                withdrawFromBalance: formState.balance!,
            })
            navigate(routes.user.withdrawalsItem({ id }))
            setErrors(null)
        } catch (e: any) {
            setErrors({ common: t('errors.something-went-wrong') })
        } finally {
            setIsPending(false)
        }
    }

    // Calculate the current balance's integer value
    const availableIntegerBalance = formState.balance 
        ? getIntegerMaxValue(
            user.balance[
                formState.balance.toLowerCase() as keyof UserEntity['balance']
            ]!
          ) 
        : 0;

    return (
        <>
            <div className={s.head}>
                <Breadcrumbs
                    items={[
                        <Link to={routes.user.withdrawals()}>
                            {t('navigation.withdrawal')}
                        </Link>,
                        <span>{t('common.creating-ticket')}</span>,
                    ]}
                />
                <h1>{t('common.creating-ticket')}</h1>
                <p className={s.description}>
                    {t('withdrawals.creating-ticket-description')}
                </p>
            </div>
            <ModuleLayout className={s.form} asForm onSubmit={onSubmit}>
                <h3>{t('withdrawals.creating-new-ticket')}</h3>
                <Select
                    label={t('withdrawals.input-balance-label')}
                    placeholder={t('balances.select-balance')}
                    options={balancesOptions}
                    value={formState.balance}
                    onChange={v => changeFormState('balance', v as BalanceType)}
                />
                <Select
                    label={t('withdrawals.withdrawals-details')}
                    options={paymentsDetails?.map(item => ({
                        value: item.id,
                        label: item.name,
                    }))}
                    value={formState.paymentDetail?.id}
                    onChange={v =>
                        changeFormState(
                            'paymentDetail',
                            paymentsDetails?.find(item => item.id === v)!,
                        )
                    }
                    isError={checkFieldError('paymentDetail')}
                />

                {formState.balance && (
                    <>
                        <Input
                            type="number"
                            label={`${t('withdrawals.withdrawals-amount')} (${t('common.min-value', { value: MIN_WITHDRAWAL_AMOUNT }).toLowerCase()})`}
                            maxValue={availableIntegerBalance}
                            value={formState.amountInUsd.toString()}
                            onChange={handleAmountChange}
                            onKeyDown={(e) => {
                                // Prevent decimal input by blocking the period/dot key
                                if (e.key === '.') {
                                    e.preventDefault();
                                }
                            }}
                            errorMessage={stringifyErrors}
                            availableValue={
                                <>
                                    {t('common.available-amount')}
                                    <span>
                                        ${' '}
                                        {availableIntegerBalance}
                                    </span>
                                </>
                            }
                        />
                        <Button
                            type="submit"
                            className="max-w-max"
                            disabled={
                                formState.amountInUsd < MIN_WITHDRAWAL_AMOUNT ||
                                formState.amountInUsd > availableIntegerBalance ||
                                isPending
                            }
                        >
                            {t('common.create-ticket')}
                        </Button>
                    </>
                )}
            </ModuleLayout>

            <Popup
                active={noPaymentDetails}
                title={t('payment-details.need-payment-details')}
                content={t('payment-details.need-payment-details-description')}
                actions={
                    <Link
                        to={routes.user.createPaymentDetail()}
                        className="max-w-max"
                    >
                        <Button asChild>{t('common.add')}</Button>
                    </Link>
                }
            />
        </>
    )
}

export default CreateWithdrawPage
