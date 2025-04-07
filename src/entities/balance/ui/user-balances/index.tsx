import React, { useMemo, useState } from 'react'
import s from './index.module.scss'
import { useTranslation } from '@/shared/lib/translations'
import classNames from 'classnames'
import Button from '@/shared/ui/button'
import { useCurrentUser, UserEntity } from '@/entities/user'
import { Link } from 'react-router-dom'
import { routes } from '@/kernel/routes'
import { TransferMoneyPopup } from '../transfer-money-popup'
import { BalanceType } from '../../model/domain'

export const UserBalances: React.FC<Props> = ({ className }) => {
    const { t } = useTranslation()
    const { user } = useCurrentUser()

    const [isTransferPopup, setIsTransferPopup] = useState(false)
    const [selectedTransferBalance, setSelectedTransferBalance] = useState<BalanceType>()

    const balances: UserBalance[] = useMemo(
        () => [
            {
                name: 'Pro',
                description: t('balances.pro-balance-text'),
                values: {
                    pro: user.balance.pro,
                    profit: user.balance.profit,
                },
                defaultTransferBalance: 'Profit',
            },
            {
                name: 'Classic',
                description: t('balances.classic-balance-text'),
                values: {
                    classic: user.balance.classic,
                    income: user.balance.income,
                },
                defaultTransferBalance: 'Classic',
            },
            {
                name: t('balances.referral'),
                description: t('balances.referral-balances-text'),
                values: {
                    referral: user.balance.referral,
                },
                defaultTransferBalance: 'Referral',
            },
        ],
        [user],
    )

    return (
        <>
            <div className={classNames(s.grid, className)}>
                {balances.map(item => (
                    <UserBalanceItem
                        key={item.name}
                        item={item}
                        openTransferPopup={() => {
                            setSelectedTransferBalance(item.defaultTransferBalance)
                            setIsTransferPopup(true)
                        }}
                    />
                ))}
            </div>

            {selectedTransferBalance && (
                <TransferMoneyPopup
                    active={isTransferPopup}
                    setActive={setIsTransferPopup}
                    defaultTransferBalance={selectedTransferBalance}
                    onClose={() => setSelectedTransferBalance(undefined)}
                />
            )}
        </>
    )
}

export const UserBalanceItem: React.FC<{
    item: UserBalance
    openTransferPopup: () => void
}> = ({ item, openTransferPopup }) => {
    const { t } = useTranslation()

    return (
        <div className={s.item}>
            <div className={s.name}>
                <h2>{item.name}</h2>
            </div>
            <p className={s.description}>{item.description}</p>
            <div className={s.value}>
                {Object.entries(item.values).map(([name, value]) => (
                    <div key={name}>
                        <h3>$ {value?.toMoney()}</h3>
                        <span>{name.toCapitalizeString()}</span>
                    </div>
                ))}
            </div>
            <div className={s.actions}>
                <Link to={routes.user.createWithdraw()}>
                    <Button variant="secondary" asChild>
                        {t('common.to-withdrawal')}
                    </Button>
                </Link>
                <Button onClick={openTransferPopup}>
                    {t('common.transfer')}
                </Button>
            </div>
        </div>
    )
}

interface UserBalance {
    name: string
    description: string
    values: Partial<UserEntity['balance']>
    defaultTransferBalance: BalanceType
}

interface Props {
    className?: string
}
