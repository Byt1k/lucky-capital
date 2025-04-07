import React, { FormEvent, useEffect, useRef, useState } from 'react'
import s from './index.module.scss'
import Input from '@/shared/ui/input'
import Button from '@/shared/ui/button'
import { checkCode } from '@/entities/registration-code'
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { changeFormState, changeStep } from '@/store/slices/auth'
import { useTranslation } from '@/shared/lib/translations'
import { AccountExists } from '@/features/auth'
import { routes } from '@/kernel/routes'
import classNames from 'classnames'
import { useSearchParams } from 'react-router-dom'

export const SignUpStep1 = React.memo(() => {
    const { t } = useTranslation()
    const [searchParams] = useSearchParams()
    const dispatch = useAppDispatch()
    const { code } = useAppSelector(state => state.auth.formState)
    const [isPending, setIsPending] = useState(false)
    const [error, setError] = useState<null | string>(null)
    const submitBtnRef = useRef<HTMLButtonElement>(null)

    const onSubmit = async (e: FormEvent) => {
        e.preventDefault()
        setIsPending(true)

        try {
            await checkCode(code)
            setError(null)
            dispatch(changeStep())
        } catch {
            setError(t('errors.invalid-code'))
        } finally {
            setIsPending(false)
        }
    }

    useEffect(() => {
        const referralCode = searchParams.get('referralCode')

        if (referralCode && submitBtnRef.current) {
            dispatch(changeFormState({ code: referralCode }))
            submitBtnRef.current.click()
        }
    }, [searchParams, submitBtnRef.current])

    return (
        <form className={s.wrapper} onSubmit={onSubmit}>
            <h2>{t('auth.registration')}</h2>
            <p className={s.description}>{t('auth.register-code')}</p>
            <Input
                value={code}
                onChange={v => dispatch(changeFormState({ code: v }))}
                label={t('register-codes.input-code')}
                placeholder="1234"
                isError={!!error}
                errorMessage={error}
                required
            />
            <div className={classNames(s.actions, s.action_noMobileReverse)}>
                <Button
                    className={s.fullWidth}
                    type="submit"
                    disabled={!code || isPending}
                    ref={submitBtnRef}
                >
                    {t('common.next')}
                </Button>
                <a
                    href={routes.external.support()}
                    target="_blank"
                    rel="noreferrer"
                    className={s.fullWidth}
                >
                    <Button variant="secondary" asChild>
                        {t('auth.no-register-code')}
                    </Button>
                </a>
            </div>
            <AccountExists />
        </form>
    )
})
