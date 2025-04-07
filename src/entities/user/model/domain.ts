import { ValidKeyPairs } from '@/shared/lib/translations'
import { Locale } from '@/shared/lib/localization'
import { z } from 'zod'

interface User {
    id: string
    accountId: number
    role: UserRole
    name: string
    email: string
    telegramUsername: string
    whatsAppPhoneNumber: string
    preferredCulture: Locale
    timezoneOffset: number
    isDisabled: boolean
    createdAtUtc: number
    updatedAtUtc: number | null
}

export interface UserByList extends User {
    balance: {
        pro: number | null
        classic: number | null
    }
    marketing: {
        accountLevel: number
        amountOfReferrals: number
        amountOfReferralsMoneyByMarketingPlan: number
        referrerId: null
    }
}

export interface UserEntity extends User {
    balance: {
        pro: number | null
        profit: number | null
        classic: number | null
        income: number | null
        referral: number | null
    }
    marketing: {
        accountLevel: number
        amountOfReferrals: number
        referralMoney: number
        referralMoneyToTheNextLevel: number
        proBalanceToTheNextLevel: number
        referrerId: null
    }
    daysToDeactivate: number | null
}

export interface ReferralUser extends User {
    balance: {
        pro: number
        classic: number
    }
    marketing: {
        accountLevel: number
        amountOfReferrals: number | null
        amountOfReferralsMoneyByMarketingPlan: number
        referrerId: string
    }
}

export type UserRole = 'lc-user' | 'lc-accountant' | 'lc-admin' | 'lc-sys-admin'

export const userRolesList: Record<UserRole, ValidKeyPairs<'roles'>> = {
    'lc-user': 'roles.lc-user',
    'lc-accountant': 'roles.lc-accountant',
    'lc-admin': 'roles.lc-admin',
    'lc-sys-admin': 'roles.lc-sys-admin',
}

export const emailValidationSchema = z
    .string()
    .min(1) // Обязательное поле
    .max(64)
    .email()
    .refine(val => val === val.toLowerCase())
    .refine(val => !val.includes(' '))

export const telegramValidationSchema = z
    .string()
    .refine(v => v.startsWith('@'))

export const usernameValidationSchema = z.string().min(2).max(64)
export const phoneNumberValidationSchema = z.string().regex(/^\+\d+$/)
