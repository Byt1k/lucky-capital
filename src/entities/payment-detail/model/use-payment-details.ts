import { useTranslation } from '@/shared/lib/translations'
import type { SelectOptionType } from '@/shared/ui/select/select'
import {
    paymentDetailsTypes,
    bankCardCurrencies,
    cryptoCurrencyList,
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

    const cryptoCurrenciesOptions = cryptoCurrencyList.map(
        (value) => ({
            value: value,
            label: value,
        }),
    )

    return {
        paymentDetailsOptions,
        bankCardCurrenciesOptions,
        cryptoCurrenciesOptions,
    }
}
