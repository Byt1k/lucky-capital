import { z } from 'zod'

export const codeValidationSchema = z.string().min(2).max(32)

export interface RegistrationCode {
    id: string
    code: string
    userId: string
    startDateAtUtc: number
    endDateAtUtc: number | null
}
