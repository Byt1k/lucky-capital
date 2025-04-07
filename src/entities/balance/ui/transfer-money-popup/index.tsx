import React, { FormEvent, useEffect, useState, useTransition } from 'react'
import s from './index.module.scss'
import Popup from '@/shared/ui/popup'
import { useTranslation } from '@/shared/lib/translations'
import Select from '@/shared/ui/select/select'
import Input from '@/shared/ui/input'
import { useCurrentUser } from '@/entities/user'
import { BalanceType } from '../../model/domain'
import { createChangeStateHandler } from '@/shared/lib/change-state-handler'
import { UserEntity } from '@/entities/user'
import { toast } from 'react-toastify'
import Button from '@/shared/ui/button'
import { transferMoney } from '../../api/transfer-money'
import { useError } from '@/shared/lib/error'

type TransferRoutes = Record<BalanceType, BalanceType[]>

const transferRoutes: Partial<TransferRoutes> = {
    Income: ['Classic', 'Pro'],
    Classic: ['Pro'],
    Referral: ['Pro'],
    Profit: ['Pro'],
}

interface FormState {
    from: BalanceType
    to: BalanceType
    amount: string
}

export const TransferMoneyPopup: React.FC<Props> = ({ active, setActive, defaultTransferBalance, onClose }) => {
    const { t } = useTranslation()
    const {
        user: { balance: userBalances },
        reFetchUser,
    } = useCurrentUser()

    const initialState: FormState = {
        from: defaultTransferBalance,
        to: transferRoutes[defaultTransferBalance]![0],
        amount: '',
    }

    const [formState, setFormState] = useState(initialState)
    const changeState = createChangeStateHandler(setFormState)
    const { stringifyErrors, setErrors, checkFieldError } =
        useError<FormState>()

    const availableAmount =
        userBalances[
            formState.from.toLowerCase() as keyof UserEntity['balance']
        ]!

    const [isPending, startTransition] = useTransition()

    const onSubmit = (e: FormEvent) => {
        e.preventDefault()

        if (+formState.amount <= 0 || +formState.amount > availableAmount) {
            setErrors({ amount: t('errors.invalid-amount') })
            return
        }

        startTransition(async () => {
            try {
                await transferMoney({
                    from: formState.from,
                    to: formState.to!,
                    amountInUsd: +formState.amount,
                })
                reFetchUser()
                setActive(false)
                toast.success(t('common.saved'))
            } catch {
                toast.error(t('errors.something-went-wrong'))
            }
        })
    }

    useEffect(() => {
        if (active) {
            setFormState(initialState)
            setErrors(null)
        }
    }, [active])

    return (
        <Popup
            active={active}
            setActive={setActive}
            onClose={onClose}
            title={t('balances.transfer-money')}
            content={t('balances.transfer-money-description')}
            actions={
                <form className={s.form} onSubmit={onSubmit}>
                    <Select
                        label={t('balances.transfer-from-balance')}
                        options={Object.keys(transferRoutes).map(item => ({
                            value: item,
                            label: item,
                        }))}
                        value={formState.from}
                        onChange={v => {
                            changeState('from', v as BalanceType)
                            changeState(
                                'to',
                                transferRoutes[v as BalanceType]![0],
                            )
                        }}
                    />
                    <Select
                        label={t('balances.transfer-to-balance')}
                        options={transferRoutes[formState.from]!.map(item => ({
                            value: item,
                            label: item,
                        }))}
                        value={formState.to}
                        onChange={v => changeState('to', v as BalanceType)}
                    />
                    <Input
                        label={t('payments.input-amount')}
                        type="number"
                        value={formState.amount}
                        onChange={v => changeState('amount', v)}
                        maxValue={availableAmount}
                        availableValue={
                            <>
                                {t('common.available-amount')}
                                <span>$ {availableAmount.toMoney()}</span>
                            </>
                        }
                        isError={checkFieldError('amount')}
                        errorMessage={stringifyErrors}
                    />

                    <div className={s.result}>
                        <div>
                            <span>{t('balances.balance-after-transfer', { name: formState.from})}</span>
                            <p>
                                $ {(userBalances[
                                    formState.from.toLowerCase() as keyof UserEntity['balance']
                                ]! - +formState.amount).toMoney()}
                            </p>
                        </div>
                        <div>
                            <span>{t('balances.balance-after-transfer', { name: formState.to })}</span>
                            <p>
                                $ {(userBalances[
                                    formState.to.toLowerCase() as keyof UserEntity['balance']
                                    ]! + +formState.amount).toMoney()}
                            </p>
                        </div>
                    </div>

                    <Button type="submit" disabled={isPending}>
                        {t('common.transfer')}
                    </Button>
                </form>
            }
        />
    )
}

interface Props {
    active: boolean
    setActive: (value: boolean) => void
    defaultTransferBalance: BalanceType
    onClose: () => void
}
