import { ValidKeyPairs } from '@/shared/lib/translations'

export type PaymentDetailType = 'BankCard' | 'CryptoAddress'

export interface PaymentDetail<T extends PaymentDetailType = PaymentDetailType> {
    id: string
    name: string
    details: string
    currency: T extends 'BankCard' ? BankCardCurrency : CryptoCurrencyWithBlockchain
    type: T
}

export const paymentDetailsTypes: Record<
    PaymentDetailType,
    ValidKeyPairs<'payment-details'>
> = {
    BankCard: 'payment-details.bank-card',
    CryptoAddress: 'payment-details.crypto',
}

export type BankCardCurrency = 'Usd' | 'Eur' | 'Rub' | 'Inr' | 'Uah' | 'Gel'

export const bankCardCurrencies: Record<BankCardCurrency, string> = {
    Usd: 'USD',
    Eur: 'EUR',
    Rub: 'RUB',
    Inr: 'INR',
    Uah: 'UAH',
    Gel: 'GEL',
}

export type CryptoCurrency = 'Usdt'

export const cryptoCurrencies: Record<CryptoCurrency, string> = {
    Usdt: 'USDT',
}

export type CryptoBlockchain = 'Trc20'

export const cryptoBlockchains: Record<CryptoBlockchain, string> = {
    Trc20: 'TRC20',
}

export type CryptoCurrencyWithBlockchain =
    `${CryptoCurrency}${CryptoBlockchain}`

interface CommonDetails {
    name: string
}

export interface BankCardDetails extends CommonDetails {
    details: {
        Number: string
        Name: string
        Country: string
        BankName: string
        Phone: string
    }
    currency: BankCardCurrency
}

export interface CryptoAddressDetails extends CommonDetails {
    details: {
        CryptoAddress: string
    }
    currency: CryptoCurrencyWithBlockchain
}

export type Details<T extends PaymentDetailType> = T extends 'BankCard'
    ? BankCardDetails
    : T extends 'CryptoAddress'
        ? CryptoAddressDetails
        : CommonDetails

export const parsePaymentDetail =
    <T extends PaymentDetailType>(paymentDetail: PaymentDetail<T>): Details<T> => {
    const keyValuePairs = paymentDetail.details.split(';')
    const parsedDetails: Details<T> = {
        name: paymentDetail.name,
        currency: paymentDetail.currency,
        details: {}
    } as Details<T>

    for (const pair of keyValuePairs) {
        const [key, value] = pair.split(':')
        if (key && value) {
            // @ts-ignore
            parsedDetails.details[key.trim()] = value.trim()
        }
    }

    return parsedDetails
}
