import React, {
    FormEvent,
    useCallback,
    useEffect,
    useState,
    useTransition,
} from 'react'
import { createChangeStateHandler } from '@/shared/lib/change-state-handler'
import { useTranslation } from '@/shared/lib/translations'
import Select from '@/shared/ui/select/select'
import Button from '@/shared/ui/button'
import Input from '@/shared/ui/input'
import s from '../../index.module.scss'
import { useError } from '@/shared/lib/error'
import ModuleLayout from '@/shared/ui/module-layout'
import {
    usePaymentDetails,
    CryptoBlockchain,
    CryptoCurrency,
} from '@/entities/payment-detail'
import {
    PaymentType,
    paymentTypes,
    createPaymentRecord,
} from '@/entities/payments'
import { getMinimumDeposits, MinDeposits } from '@/entities/balance'
import Preloader from '@/shared/ui/preloader'

interface FormState {
    type: PaymentType
    amountToDeposit: string
    cryptoCurrency: CryptoCurrency
    cryptoBlockchain: CryptoBlockchain
}

export const TopUpBalanceForm: React.FC<Props> = ({
    fetchLastActivePayment,
}) => {
    const { t } = useTranslation()
    const { cryptoCurrenciesOptions, cryptoBlockchainsOptions } =
        usePaymentDetails()

    const [minDeposits, setMinDeposits] = useState<MinDeposits>()

    useEffect(() => {
        getMinimumDeposits()
            .then(res => setMinDeposits(res))
            .catch(() =>
                setMinDeposits({
                    minimumClassicDeposit: 0,
                    minimumProDeposit: 0,
                }),
            )
    }, [])

    const [formState, setFormState] = useState<FormState>({
        type: 'DepositToPro',
        amountToDeposit: '',
        cryptoCurrency: 'Usdt',
        cryptoBlockchain: 'Trc20',
    })
    const [isPending, startTransition] = useTransition()

    const changeFormState = useCallback(
        createChangeStateHandler(setFormState),
        [],
    )
    const { setErrors, checkFieldError, stringifyErrors } =
        useError<FormState>()

    const onSubmit = (e: FormEvent) => {
        e.preventDefault()

        if (+formState.amountToDeposit <= 0) {
            setErrors({ amountToDeposit: t('errors.invalid-amount') })
            return
        }

        const minDeposit = {
            DepositToClassic: minDeposits!.minimumClassicDeposit,
            DepositToPro: minDeposits!.minimumProDeposit,
        }[formState.type]

        if (+formState.amountToDeposit < minDeposit) {
            setErrors({
                amountToDeposit: t('errors.invalid-min-amount', {
                    min: String(minDeposit),
                }),
            })
            return
        }

        startTransition(async () => {
            try {
                await createPaymentRecord({
                    type: formState.type,
                    amountToDeposit: +formState.amountToDeposit,
                    payCurrency: `${formState.cryptoCurrency}${formState.cryptoBlockchain}`,
                })

                await fetchLastActivePayment()

                setErrors(null)
            } catch (e: any) {
                setErrors({ common: t('errors.something-went-wrong') })
            }
        })
    }

    if (!minDeposits) {
        return <Preloader />
    }

    return (
        <ModuleLayout className={s.wrapper} asForm onSubmit={onSubmit}>
            <Select
                label={t('balances.input-top-up-balance')}
                placeholder={t('balances.select-balance')}
                options={paymentTypes.map(item => ({
                    value: item,
                    label: t(`balances.deposit-balance`, {
                        name: {
                            DepositToPro: 'Pro',
                            DepositToClassic: 'Classic',
                        }[item],
                    }),
                }))}
                value={formState.type}
                onChange={v => changeFormState('type', v as PaymentType)}
            />
            <Input
                label={`${t('payments.input-amount')} (${t('common.min-value', {
                    value: {
                        DepositToClassic: String(
                            minDeposits.minimumClassicDeposit,
                        ),
                        DepositToPro: String(minDeposits.minimumProDeposit),
                    }[formState.type],
                }).toLowerCase()})`}
                value={formState.amountToDeposit}
                onChange={v => changeFormState('amountToDeposit', v)}
                isError={checkFieldError('amountToDeposit')}
                type="number"
            />
            <Select
                label={t('payment-details.input-currency')}
                options={cryptoCurrenciesOptions}
                value={formState.cryptoCurrency}
                onChange={v =>
                    changeFormState('cryptoCurrency', v as CryptoCurrency)
                }
            />
            <Select
                label={t('payment-details.input-blockchain')}
                options={cryptoBlockchainsOptions}
                value={formState.cryptoBlockchain}
                onChange={v =>
                    changeFormState('cryptoBlockchain', v as CryptoBlockchain)
                }
                errorMessage={stringifyErrors}
            />

            <Button type="submit" disabled={isPending} className="max-w-max">
                {t('balances.top-up')}
            </Button>
        </ModuleLayout>
    )
}

interface Props {
    fetchLastActivePayment: () => Promise<void>
}
