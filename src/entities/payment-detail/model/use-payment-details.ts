import { useTranslation } from '@/shared/lib/translations'
import type { SelectOptionType } from '@/shared/ui/select/select'
import {
    paymentDetailsTypes,
    bankCardCurrencies,
    cryptoCurrencies,
    cryptoBlockchains,
} from './domain'

export const usePaymentDetails = () => {
    const { t } = useTranslation()

    const paymentDetailsOptions: SelectOptionType[] = Object.entries(
        paymentDetailsTypes,
    ).map(([key, value]) => ({
        value: key,
        label: t(value),
    }))

    const bankCardCurrenciesOptions = Object.entries(bankCardCurrencies).map(
        ([key, value]) => ({
            value: key,
            label: value,
        }),
    )

    const cryptoCurrenciesOptions = Object.entries(cryptoCurrencies).map(
        ([key, value]) => ({
            value: key,
            label: value,
        }),
    )

    const cryptoBlockchainsOptions = Object.entries(cryptoBlockchains).map(
        ([key, value]) => ({
            value: key,
            label: value,
        }),
    )

    return {
        paymentDetailsOptions,
        bankCardCurrenciesOptions,
        cryptoCurrenciesOptions,
        cryptoBlockchainsOptions,
    }
}
