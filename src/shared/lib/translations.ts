import { useAppSelector } from '@/store/hooks'
import ru from '@/i18n/ru.json'
import hi from '@/i18n/hi.json'
import es from '@/i18n/es.json'
import en from '@/i18n/en.json'
import uk from '@/i18n/uk.json'

type Translations = typeof ru

export type TranslationKeys = keyof Translations
export type TranslationSubKeys<T extends TranslationKeys> =
    keyof Translations[T] & string
export type ValidKeyPairs<T extends TranslationKeys> =
    `${T}.${TranslationSubKeys<T>}`

export const curriedTranslationPair = <T extends TranslationKeys>(key: T) => {
    return (subKey: TranslationSubKeys<T>): ValidKeyPairs<T> => {
        return `${key}.${subKey}`
    }
}

export const useTranslation = () => {
    const { locale } = useAppSelector(state => state.locale)

    let translations = ru

    switch (locale) {
        case 'ru-RU':
            translations = ru
            break
        case 'hi-IN':
            translations = hi as unknown as Translations
            break
        case 'es-ES':
            translations = es as unknown as Translations
            break
        case 'en-US':
            translations = en as unknown as Translations
            break
        case 'uk-UA':
            translations = uk as unknown as Translations
            break
    }

    return {
        t<T extends TranslationKeys>(
            str: ValidKeyPairs<T>,
            variables?: Record<string, string>,
        ) {
            const [key, subKey] = str.split('.') as [T, TranslationSubKeys<T>]
            let result = translations[key][subKey] as string

            if (variables) {
                Object.entries(variables).forEach(([key, value]) => {
                    result = result.replace(`{{${key}}}`, value)
                })
            }

            return result
        },
    }
}
