import { configureStore } from '@reduxjs/toolkit'
import localeSlice from './slices/locale'
import authSlice from './slices/auth'

export const store = configureStore({
    reducer: {
        locale: localeSlice,
        auth: authSlice,
    },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
