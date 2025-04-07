import { useMemo } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { changeLocale } from '@/store/slices/locale'
import { useTranslation } from './translations'
import { SelectOptionType } from '../ui/select/select'
import { updateMe, useCurrentUser } from '@/entities/user'

export type Locale = 'ru-RU' | 'en-US' | 'hi-IN' | 'es-ES' | 'uk-UA'

export const useLocalization = () => {
    const dispatch = useAppDispatch()
    const { locale } = useAppSelector(state => state.locale)
    const { t } = useTranslation()
    const { setUser } = useCurrentUser()

    const shortLocationsEnum: Record<Locale, string> = useMemo(
        () => ({
            'ru-RU': 'ru',
            'en-US': 'en',
            'es-ES': 'es',
            'uk-UA': 'uk',
            'hi-IN': 'hi',
        }),
        [],
    )

    const localesList: Record<Locale, { name: string; icon: string }> = useMemo(
        () => ({
            'ru-RU': {
                name: t('locales.ru-RU'),
                icon: '/locales/ru.png',
            },
            'en-US': {
                name: t('locales.en-US'),
                icon: '/locales/en.png',
            },
            'hi-IN': {
                name: t('locales.hi-IN'),
                icon: '/locales/hi.png',
            },
            'es-ES': {
                name: t('locales.es-ES'),
                icon: '/locales/sp.png',
            },
            'uk-UA': {
                name: t('locales.uk-UA'),
                icon: '/locales/uk.png',
            },
        }),
        [],
    )

    const localesEntries = Object.entries(localesList).map(
        item => item as [Locale, (typeof localesList)[Locale]],
    )

    const localesOptions = useMemo(() => {
        const options: SelectOptionType[] = localesEntries.map(
            ([locale, localeInfo]) => ({
                value: locale,
                label: localeInfo.name,
            }),
        )
        return options
    }, [])

    const changeSystemLocale = (locale: Locale) => {
        try {
            updateMe({ preferredCulture: locale })
            setUser(prev => ({ ...prev!, preferredCulture: locale }))
        } catch {
            //
        }

        dispatch(changeLocale(locale))
    }

    return {
        systemLocale: locale,
        changeSystemLocale,
        shortLocale: shortLocationsEnum[locale],
        localesList,
        localesEntries,
        localesOptions,
    }
}
