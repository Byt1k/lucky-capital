import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface AuthState {
    registrationStatus: 'pending' | 'success' | 'error-email-exists'
    step: number
    formState: {
        code: string
        name: string
        email: string
        telegramUsername: string
        whatsAppPhoneNumber: string
        password: string
    }
}

const initialState: AuthState = {
    registrationStatus: 'pending',
    step: 1,
    formState: {
        code: '',
        name: '',
        email: '',
        telegramUsername: '',
        whatsAppPhoneNumber: '',
        password: '',
    },
}

type ChangeStatePayload = Partial<AuthState['formState']>

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        changeFormState: (
            state,
            { payload }: PayloadAction<ChangeStatePayload>,
        ) => {
            state.formState = { ...state.formState, ...payload }
        },

        changeStep: (
            state,
            { payload = 1 }: PayloadAction<number | undefined>,
        ) => {
            // if (state.step + payload > STEPS_COUNT || state.step + payload <= 0) {
            //     return
            // }
            state.step = state.step + payload
        },

        changeRegistrationStatus: (
            state,
            { payload }: PayloadAction<AuthState['registrationStatus']>,
        ) => {
            state.registrationStatus = payload
        },
    },
})

export const { changeFormState, changeStep, changeRegistrationStatus } =
    authSlice.actions

export default authSlice.reducer
