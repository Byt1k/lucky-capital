import React, { FormEvent, useCallback, useEffect, useState } from 'react'
import s from './index.module.scss'
import { useTranslation } from '@/shared/lib/translations'
import Button from '@/shared/ui/button'
import classNames from 'classnames'
import Input from '@/shared/ui/input'
import Select from '@/shared/ui/select/select'
import { useCurrentUser } from '../../model/use-current-user'
import { useLocalization, Locale } from '@/shared/lib/localization'
import { UpdateCurrentUserDto, updateMe } from '../../api/update-me'
import { getMe } from '../../api/get-me'
import { createChangeStateHandler } from '@/shared/lib/change-state-handler'
import { useError } from '@/shared/lib/error'
import {
    telegramValidationSchema,
    usernameValidationSchema,
} from '../../model/domain'
import { toast } from 'react-toastify'
import ModuleLayout from '@/shared/ui/module-layout'
import { useTimeZone } from '@/shared/lib/time-zone'

export const PersonalInfo: React.FC<Props> = ({ className }) => {
    const { t } = useTranslation()
    const { user, setUser } = useCurrentUser()
    const { localesOptions } = useLocalization()
    const { timezoneOptions } = useTimeZone()

    const [formState, setFormState] = useState<UpdateCurrentUserDto>({
        name: user.name,
        telegramUsername: user.telegramUsername,
        preferredCulture: user.preferredCulture,
        timezoneOffset: user.timezoneOffset,
    })

    const changeFormState = useCallback(
        createChangeStateHandler(setFormState),
        [],
    )
    const { stringifyErrors, checkFieldError, setErrors } =
        useError<UpdateCurrentUserDto>()
    const [isPending, setIsPending] = useState(false)

    useEffect(() => {
        setFormState({
            name: user.name,
            telegramUsername: user.telegramUsername,
            preferredCulture: user.preferredCulture,
            timezoneOffset: user.timezoneOffset,
        })
    }, [user])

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
            telegramValidationSchema.parse(formState.telegramUsername)
            setErrors(null)
        } catch {
            setErrors({ telegramUsername: t('errors.invalid-telegram') })
            return
        }

        setIsPending(true)

        try {
            await updateMe(formState)
            const res = await getMe()
            setUser(res)
            setErrors(null)
            toast.success(t('common.saved'))
        } catch {
            setErrors({ common: t('errors.something-went-wrong') })
        } finally {
            setIsPending(false)
        }
    }

    return (
        <ModuleLayout
            className={classNames(s.wrapper, className)}
            asForm
            onSubmit={onSubmit}
        >
            <h3>{t('user.personal-info')}</h3>
            {t('user.personal-info-text') && (
                <p className={s.description}>{t('user.personal-info-text')}</p>
            )}

            <Input
                label={t('user.your-name')}
                value={formState.name}
                onChange={v => changeFormState('name', v)}
                isError={checkFieldError('name')}
            />
            <Input
                label={t('user.your-email')}
                defaultValue={user.email}
                locked
            />
            <Input
                label={t('user.your-telegram')}
                value={formState.telegramUsername}
                onChange={v => changeFormState('telegramUsername', v)}
                isError={checkFieldError('telegramUsername')}
            />
            <Select
                label={t('user.preferred-culture')}
                options={localesOptions}
                value={formState.preferredCulture}
                onChange={v => changeFormState('preferredCulture', v as Locale)}
            />
            <Select
                label={t('user.your-timezone')}
                value={formState.timezoneOffset?.toString()}
                onChange={v => changeFormState('timezoneOffset', +v!)}
                options={timezoneOptions}
                errorMessage={stringifyErrors}
            />

            <div className={s.actions}>
                <Button type="submit" disabled={isPending}>
                    {t('common.save-changes')}
                </Button>
            </div>
        </ModuleLayout>
    )
}

interface Props {
    className?: string
}
