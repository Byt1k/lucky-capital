import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Locale } from '@/shared/lib/localization'

interface LocaleState {
    locale: Locale
}

const initialState: LocaleState = {
    locale: 'ru-RU',
}

export const localeSlice = createSlice({
    name: 'locale',
    initialState,
    reducers: {
        changeLocale: (state, { payload }: PayloadAction<Locale>) => {
            state.locale = payload
        },
    },
})

export const { changeLocale } = localeSlice.actions

export default localeSlice.reducer
