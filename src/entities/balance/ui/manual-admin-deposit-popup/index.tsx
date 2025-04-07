import React, { FormEvent, useEffect, useMemo, useState, useTransition } from 'react'
import { toast } from 'react-toastify'
import s from './index.module.scss'
import { useTranslation } from '@/shared/lib/translations'
import Input from '@/shared/ui/input'
import Button from '@/shared/ui/button'
import { manualDepositMoney, ManualDepositMoneyDto } from '../../api/manual-deposit-money'
import Popup from '@/shared/ui/popup'
import { UserEntity } from '@/entities/user'

export const ManualAdminDepositPopup: React.FC<Props> = ({
    active,
    setActive,
    user,
    selectedBalance,
    refreshUser,
    onClose
}) => {
    const { t } = useTranslation()
    const [amount, setAmount] = useState('')
    const [isPending, startTransition] = useTransition()
    const [error, setError] = useState<string>()
    const [isConfirm, setIsConfirm] = useState(false)

    useEffect(() => {
        if (active) {
            setAmount('')
        }
    }, [active])

    const onSubmit = (e: FormEvent) => {
        e.preventDefault()

        if (isNaN(+amount) || +amount <= 0) {
            setError(t('errors.invalid-amount'))
            return
        }

        setError(undefined)
        setIsConfirm(true)
    }

    const confirm = () => {
        startTransition(async () => {
            try {
                await manualDepositMoney(user.id, {
                    toBalance: selectedBalance!,
                    amountInUsd: +amount,
                })
                refreshUser()
                toast.success(t('common.saved'))
                setActive(false)
            } catch {
                toast.error(t('errors.something-went-wrong'))
            }
        })
    }

    const title = useMemo(
        () => !isConfirm
            ? t('balances.deposit-balance', { name: selectedBalance! })
            : t('common.confirm-form-data'),
        [isConfirm, selectedBalance],
    )

    const description = useMemo(
        () => !isConfirm
            ? t('balances.manual-deposit-description')
            : t('balances.manual-deposit-confirm', {
                userId: String(user.accountId),
                balance: selectedBalance!,
                amount: amount
            }),
        [isConfirm, user, selectedBalance, amount],
    )

    return (
        <Popup
            active={active}
            setActive={setActive}
            onClose={() => {
                onClose()
                setIsConfirm(false)
            }}
            title={title}
            content={description}
            actions={
                selectedBalance && (
                    !isConfirm ? (
                        <form className={s.form} onSubmit={onSubmit}>
                            <Input
                                label={t('payments.input-amount')}
                                value={amount}
                                onChange={setAmount}
                                type="number"
                                required
                                isError={!!error}
                                errorMessage={error}
                            />
                            <div className={s.actions}>
                                <Button type="submit">
                                    {t('balances.top-up')}
                                </Button>
                                <Button variant="secondary" onClick={() => setActive(false)}>
                                    {t('common.cancel')}
                                </Button>
                            </div>
                        </form>
                    ) : (
                        <div className={s.actions}>
                            <Button disabled={isPending} onClick={confirm}>
                                {t('balances.top-up')}
                            </Button>
                            <Button variant="secondary" onClick={() => setActive(false)}>
                                {t('common.cancel')}
                            </Button>
                        </div>
                    )
                )
            }
        />
    )
}

interface Props {
    active: boolean
    setActive: (v: boolean) => void
    selectedBalance: ManualDepositMoneyDto['toBalance'] | undefined
    onClose: () => void
    user: UserEntity
    refreshUser: () => void
}