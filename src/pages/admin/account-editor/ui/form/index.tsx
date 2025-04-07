import React, { FormEvent, useMemo, useState, useTransition } from 'react'
import s from './index.module.scss'
import {
    telegramValidationSchema,
    usernameValidationSchema,
    phoneNumberValidationSchema,
    emailValidationSchema,
    userRolesList,
    UserEntity,
    UserRole,
    updateUser,
    createUser,
    useCurrentUser,
} from '@/entities/user'
import { toast } from 'react-toastify'
import { useError } from '@/shared/lib/error'
import { useTranslation } from '@/shared/lib/translations'
import Input from '@/shared/ui/input'
import Select, { SelectOptionType } from '@/shared/ui/select/select'
import Button from '@/shared/ui/button'
import { Locale } from '@/shared/lib/localization'
import { useLocalization } from '@/shared/lib/localization'
import { useTimeZone } from '@/shared/lib/time-zone'
import { createChangeStateHandler } from '@/shared/lib/change-state-handler'
import { useNavigate } from 'react-router-dom'
import { routes } from '@/kernel/routes'

export interface FormState {
    name: string
    email: string
    telegramUsername: string
    whatsAppPhoneNumber: string
    role: UserRole
    preferredCulture: Locale
    timezoneOffset: number
}

export const AccountEditorForm: React.FC<Props> = ({ user }) => {
    const { t } = useTranslation()
    const { user: currentUser } = useCurrentUser()
    const { setErrors, stringifyErrors, checkFieldError } =
        useError<FormState>()
    const [isPending, startTransition] = useTransition()
    const navigate = useNavigate()

    const { localesOptions } = useLocalization()
    const { timezoneOptions } = useTimeZone()

    const initialState: FormState = useMemo(
        (): FormState => ({
            name: user?.name ?? '',
            email: user?.email ?? '',
            telegramUsername: user?.telegramUsername ?? '',
            whatsAppPhoneNumber: user?.whatsAppPhoneNumber ?? '',
            role: user?.role ?? 'lc-user',
            preferredCulture: user?.preferredCulture ?? 'ru-RU',
            timezoneOffset: user?.timezoneOffset ?? 3,
        }),
        [user],
    )

    const [formState, setFormState] = useState(initialState)
    const changeFormState = createChangeStateHandler(setFormState)

    const onSubmit = async (e: FormEvent) => {
        e.preventDefault()

        try {
            usernameValidationSchema.parse(formState.name)
            setErrors(null)
        } catch {
            setErrors({
                name: t('errors.string-limits', {
                    name: t('common.name'),
                    min: '2',
                    max: '64',
                }),
            })
            return
        }

        try {
            emailValidationSchema.parse(formState.email)
            setErrors(null)
        } catch {
            setErrors({ email: t('errors.invalid-email') })
            return
        }

        if (
            (!formState.telegramUsername && !formState.whatsAppPhoneNumber) ||
            (formState.telegramUsername && formState.whatsAppPhoneNumber)
        ) {
            setErrors({
                telegramUsername: t('errors.should-be-telegram-or-whatsapp'),
            })
            return
        }

        if (formState.telegramUsername) {
            try {
                telegramValidationSchema.parse(formState.telegramUsername)
                setErrors(null)
            } catch {
                setErrors({ telegramUsername: t('errors.invalid-telegram') })
                return
            }
        }

        if (formState.whatsAppPhoneNumber) {
            try {
                phoneNumberValidationSchema.parse(formState.whatsAppPhoneNumber)
                setErrors(null)
            } catch {
                setErrors({
                    whatsAppPhoneNumber: t('errors.invalid-phone-number'),
                })
                return
            }
        }

        startTransition(async () => {
            try {
                if (user) {
                    await updateUser(user.id, {
                        name: formState.name,
                        telegramUsername: formState.telegramUsername,
                        preferredCulture: formState.preferredCulture,
                        timezoneOffset: formState.timezoneOffset,
                    })
                    navigate(routes.admin.accountsItem({ id: user.id }))
                } else {
                    const { id } = await createUser(formState)
                    navigate(routes.admin.accountsItem({ id }))
                }

                setErrors(null)
                toast.success(t('common.saved'))
            } catch {
                setErrors({ common: t('errors.something-went-wrong') })
            }
        })
    }

    const userRoleOptions = useMemo((): SelectOptionType[] => {
        const options = Object.entries(userRolesList).map(([value, key]) => ({
            value: value as UserRole,
            label: t(key),
        }))

        if (currentUser.role === 'lc-sys-admin') {
            return options.filter(option => option.value === 'lc-user')
        }

        return options
    }, [currentUser, t])

    return (
        <form className={s.form} onSubmit={onSubmit}>
            <Input
                label={t('user.username')}
                value={formState.name}
                onChange={v => changeFormState('name', v)}
                isError={checkFieldError('name')}
                required
            />
            <Input
                label={t('common.email')}
                value={formState.email}
                onChange={v => changeFormState('email', v)}
                locked={!!user}
                isError={checkFieldError('email')}
                required
            />
            <Input
                label={t('common.telegram')}
                value={formState.telegramUsername}
                onChange={v => changeFormState('telegramUsername', v)}
                isError={checkFieldError('telegramUsername')}
            />
            <Input
                type="number"
                label={t('common.whatsapp')}
                value={formState.whatsAppPhoneNumber}
                onChange={v => changeFormState('whatsAppPhoneNumber', v)}
                isError={checkFieldError('whatsAppPhoneNumber')}
            />
            <Select
                label={t('user.user-role')}
                options={userRoleOptions}
                value={formState.role}
                onChange={v => changeFormState('role', v as UserRole)}
                locked={!!user}
            />
            <Select
                label={t('user.preferred-culture')}
                options={localesOptions}
                value={formState.preferredCulture}
                onChange={v => changeFormState('preferredCulture', v as Locale)}
            />
            <Select
                label={t('common.timezone')}
                value={formState.timezoneOffset.toString()}
                onChange={v => changeFormState('timezoneOffset', +v!)}
                options={timezoneOptions}
                errorMessage={stringifyErrors}
            />

            <Button type="submit" disabled={isPending}>
                {t(`common.${user ? 'edit' : 'create'}`)}
            </Button>
        </form>
    )
}

interface Props {
    user: UserEntity | null
}
