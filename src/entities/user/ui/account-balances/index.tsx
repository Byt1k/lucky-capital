import React, { useMemo, useState } from 'react'
import ModuleLayout from '@/shared/ui/module-layout'
import { UserEntity } from '../../model/domain'
import Table, { TableColumns } from '@/shared/ui/table'
import { useTranslation } from '@/shared/lib/translations'
import Button from '@/shared/ui/button'
import { ManualDepositMoneyDto, ManualAdminDepositPopup } from '@/entities/balance'
import s from './index.module.scss'

interface AccountBalancesItem {
    name: string
    balance: number | null
}

export const AccountBalances: React.FC<Props> = React.memo(
    ({ user, refreshUser, className }) => {
        const { t } = useTranslation()

        const [isDeposit, setIsDeposit] = useState(false)
        const [selectedDepositBalance, setSelectedDepositBalance] =
            useState<ManualDepositMoneyDto['toBalance']>()

        const columns = useMemo(
            (): TableColumns<AccountBalancesItem> => [
                {
                    name: t('common.title'),
                    key: 'name',
                    dataIndex: 'name',
                },
                {
                    name: t('balances.balance'),
                    key: 'balance',
                    render: ({ balance }) => balance !== null ? `$ ${balance?.toMoney()}` : '',
                },
                {
                    key: 'action',
                    className: s.actionColumn,
                    render: ({ name }) => {
                        if (['Pro', 'Classic'].includes(name)) {
                            return (
                                <Button
                                    className="ml-auto"
                                    variant="outlined"
                                    onClick={() => {
                                        setSelectedDepositBalance(
                                            name as ManualDepositMoneyDto['toBalance'],
                                        )
                                        setIsDeposit(true)
                                    }}
                                >
                                    {t('balances.top-up')}
                                </Button>
                            )
                        }

                        return null
                    },
                },
            ],
            [t],
        )

        const data = useMemo(
            (): AccountBalancesItem[] =>
                Object.entries(user.balance).map(([name, balance]) => ({
                    name: name.toCapitalizeString(),
                    balance,
                })),
            [user],
        )

        return (
            <>
                <ModuleLayout className={className}>
                    <Table<AccountBalancesItem> columns={columns} data={data} />
                </ModuleLayout>

                <ManualAdminDepositPopup
                    active={isDeposit}
                    setActive={setIsDeposit}
                    onClose={() => setSelectedDepositBalance(undefined)}
                    selectedBalance={selectedDepositBalance}
                    user={user}
                    refreshUser={refreshUser}
                />
            </>
        )
    },
)

interface Props {
    user: UserEntity
    refreshUser: () => void
    className?: string
}
