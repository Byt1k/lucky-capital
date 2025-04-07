import React, { FormEvent, useCallback, useMemo, useState } from 'react'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { useTranslation } from '@/shared/lib/translations'
import s from './index.module.scss'
import { routes } from '@/kernel/routes'
import Select from '@/shared/ui/select/select'
import Input from '@/shared/ui/input'
import Button from '@/shared/ui/button'
import {
    usePaymentDetails,
    PaymentDetailType,
    BankCardCurrency,
    CryptoCurrency,
    CryptoBlockchain,
    createPaymentDetail,
} from '@/entities/payment-detail'
import { createChangeStateHandler } from '@/shared/lib/change-state-handler'
import { Link, useNavigate } from 'react-router-dom'
import { useMask } from '@react-input/mask'
import { toast } from 'react-toastify'
import { z } from 'zod'
import { useError } from '@/shared/lib/error'
import ModuleLayout from '@/shared/ui/module-layout'

interface FormState {
    type: PaymentDetailType
    name: string
    // bank card
    bankCardCurrency: BankCardCurrency
    bankName: string
    bankCountry: string
    bankCardNumber: string
    bankCardholderName: string
    phone: string
    // crypto
    cryptoWalletAddress: string
    cryptoCurrency: CryptoCurrency
    cryptoBlockchain: CryptoBlockchain
}

const nameSchema = z.string().min(3).max(64)

const CreatePaymentDetailPage = () => {
    const navigate = useNavigate()
    const { t } = useTranslation()
    const {
        paymentDetailsOptions,
        bankCardCurrenciesOptions,
        cryptoCurrenciesOptions,
        cryptoBlockchainsOptions,
    } = usePaymentDetails()

    const initialState: FormState = useMemo(
        () => ({
            type: 'BankCard',
            name: '',
            bankCardCurrency: 'Usd',
            bankName: '',
            bankCountry: '',
            bankCardNumber: '',
            bankCardholderName: '',
            phone: '',
            cryptoWalletAddress: '',
            cryptoCurrency: 'Usdt',
            cryptoBlockchain: 'Trc20',
        }),
        [],
    )

    const [formState, setFormState] = useState(initialState)
    const [isPending, setIsPending] = useState(false)

    const changeFormState = useCallback(
        createChangeStateHandler(setFormState),
        [],
    )

    const { stringifyErrors, setErrors, checkFieldError } =
        useError<FormState>()

    const onSubmit = async (e: FormEvent) => {
        e.preventDefault()

        const { error: nameValidationErr } = nameSchema.safeParse(
            formState.name,
        )

        if (nameValidationErr) {
            setErrors({
                name: t('errors.string-limits', {
                    name: t('common.name'),
                    min: '3',
                    max: '64',
                }),
            })
            return
        }

        setIsPending(true)

        try {
            if (formState.type === 'BankCard') {
                await createPaymentDetail(formState.type, {
                    name: formState.name,
                    currency: formState.bankCardCurrency,
                    details: {
                        Number: formState.bankCardNumber,
                        Name: formState.bankCardholderName,
                        Country: formState.bankCountry,
                        BankName: formState.bankName,
                        Phone: formState.phone,
                    },
                })
            }

            if (formState.type === 'CryptoAddress') {
                await createPaymentDetail(formState.type, {
                    name: formState.name,
                    currency: `${formState.cryptoCurrency}${formState.cryptoBlockchain}`,
                    details: {
                        CryptoAddress: formState.cryptoWalletAddress,
                    },
                })
            }

            toast.success(t('common.saved'))
            navigate(-1)
            setErrors(null)
        } catch (e: any) {
            setErrors({ common: 'Something went wrong' })
        } finally {
            setIsPending(false)
        }
    }

    const bankCardNumberRef = useMask({
        mask: '____ ____ ____ ____',
        replacement: { _: /\d/ },
    })

    return (
        <>
            <div className={s.head}>
                <Breadcrumbs
                    items={[
                        <Link to={routes.settings()}>
                            {t('user.personal-account')}
                        </Link>,
                        <span>{t('payment-details.title')}</span>,
                    ]}
                />
                <h1 className={s.title}>{t('payment-details.title')}</h1>
                <p className={s.description}>
                    {t('payment-details.description')}
                </p>
            </div>

            <ModuleLayout className={s.form} asForm onSubmit={onSubmit}>
                <h3>{t('payment-details.creating')}</h3>
                <Select
                    label={t('payment-details.input-type')}
                    options={paymentDetailsOptions}
                    value={formState.type}
                    onChange={v =>
                        changeFormState('type', v as PaymentDetailType)
                    }
                />
                <Input
                    label={t('payment-details.input-name')}
                    value={formState.name}
                    onChange={v => changeFormState('name', v)}
                    isError={checkFieldError('name')}
                    required
                />

                {formState.type === 'BankCard' && (
                    <>
                        <Select
                            label={t('payment-details.input-currency')}
                            options={bankCardCurrenciesOptions}
                            value={formState.bankCardCurrency}
                            onChange={v =>
                                changeFormState(
                                    'bankCardCurrency',
                                    v as BankCardCurrency,
                                )
                            }
                        />
                        <Input
                            label={t('payment-details.input-bank-name')}
                            value={formState.bankName}
                            onChange={v => changeFormState('bankName', v)}
                            required
                        />
                        <Input
                            label={t('payment-details.input-bank-country')}
                            value={formState.bankCountry}
                            onChange={v => changeFormState('bankCountry', v)}
                            required
                        />
                        <Input
                            label={t('payment-details.input-card-number')}
                            value={formState.bankCardNumber}
                            onChange={v => changeFormState('bankCardNumber', v)}
                            ref={bankCardNumberRef}
                            required
                        />
                        <Input
                            label={t('payment-details.input-cardholder-name')}
                            value={formState.bankCardholderName}
                            onChange={v =>
                                changeFormState('bankCardholderName', v)
                            }
                            required
                        />
                        <Input
                            label={t('payment-details.input-phone-number')}
                            value={formState.phone}
                            onChange={v =>
                                changeFormState('phone', v)
                            }
                            errorMessage={stringifyErrors}
                        />
                    </>
                )}

                {formState.type === 'CryptoAddress' && (
                    <>
                        <Input
                            label={t('payment-details.input-crypto-address')}
                            value={formState.cryptoWalletAddress}
                            onChange={v =>
                                changeFormState('cryptoWalletAddress', v)
                            }
                            required
                        />
                        <Select
                            label={t('payment-details.input-currency')}
                            options={cryptoCurrenciesOptions}
                            value={formState.cryptoCurrency}
                            onChange={v =>
                                changeFormState(
                                    'cryptoCurrency',
                                    v as CryptoCurrency,
                                )
                            }
                        />
                        <Select
                            label={t('payment-details.input-blockchain')}
                            options={cryptoBlockchainsOptions}
                            value={formState.cryptoBlockchain}
                            onChange={v =>
                                changeFormState(
                                    'cryptoBlockchain',
                                    v as CryptoBlockchain,
                                )
                            }
                            errorMessage={stringifyErrors}
                        />
                    </>
                )}

                <Button
                    type="submit"
                    className="max-w-max"
                    disabled={isPending}
                >
                    {t('common.create')}
                </Button>
            </ModuleLayout>
        </>
    )
}

export default CreatePaymentDetailPage
