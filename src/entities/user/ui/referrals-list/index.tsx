import React, { useMemo } from 'react'
import Table from '@/shared/ui/table'
import { ReferralUser, UserRole, userRolesList } from '../../model/domain'
import { useCurrentUser } from '../../model/use-current-user'
import { useTranslation } from '@/shared/lib/translations'
import { TableColumns } from '@/shared/ui/table'
import s from './index.module.scss'
import { ticksToDate } from '@/shared/lib/datetime-converter'
import Tag from '@/shared/ui/tag'
import { routes } from '@/kernel/routes'
import { PaginationRequestData } from '@/shared/lib/pagination-request'
import ModuleLayout from '@/shared/ui/module-layout'
import Pagination, { RowsCountSelect } from '@/shared/ui/pagination'
import Input from '@/shared/ui/input'
import Select from '@/shared/ui/select/select'
import TableLink from '@/shared/ui/table/table-link'

export const ReferralsList: React.FC<Props> = ({
    title,
    data: {
        list,
        total,
        pageSize,
        setPageSize,
        currentPage,
        setCurrentPage,
        isPending,
    },
    searchTerm,
    setSearchTerm,
    selectedRole,
    setSelectedRole,
    isDisabled,
    setIsDisabled,
}) => {
    const { t } = useTranslation()
    const { user: currentUser } = useCurrentUser()

    const columns = useMemo(
        (): TableColumns<ReferralUser> => [
            {
                name: t('common.id'),
                key: 'id',
                className: s.numberColumn,
                render: user => user.accountId,
            },
            {
                name: t('user.user'),
                key: 'user',
                mobileTitleHidden: true,
                render: user => (
                    <div className={s.userColumn}>
                        <span>{t(userRolesList[user.role])}</span>
                        <p>{user.name}</p>
                        <span>{user.email}</span>
                        <span>
                            {user.telegramUsername || user.whatsAppPhoneNumber}
                        </span>
                    </div>
                ),
            },
            {
                name: t('common.date'),
                key: 'date',
                className: s.dateColumn,
                render: user =>
                    ticksToDate(user.createdAtUtc),
            },
            {
                name: `${t('balances.balance')} Pro`,
                key: 'pro-balance',
                className: s.column,
                render: user => `$ ${user.balance.pro.toMoney()}`,
            },
            {
                name: `${t('balances.balance')} Classic`,
                key: 'classic-balance',
                className: s.column,
                render: user => `$ ${user.balance.classic.toMoney()}`,
            },
            {
                name: t('user.amount-referrals'),
                key: 'referrals-count',
                className: s.column,
                render: user => user.marketing.amountOfReferrals,
            },
            {
                name: t('user.amount-attracted-money'),
                key: 'attracted-money',
                className: s.column,
                render: user =>
                    `$ ${user.marketing.amountOfReferralsMoneyByMarketingPlan.toMoney()}`,
            },
            {
                name: t('common.status'),
                key: 'status',
                mobileTitleHidden: true,
                className: s.statusColumn,
                render: ({ isDisabled }) => (
                    <Tag variant={isDisabled ? 'info' : 'success'}>
                        {t(`user.${isDisabled ? 'disabled' : 'active'}`)}
                    </Tag>
                ),
            },
            {
                key: 'action',
                className: s.linkColumn,
                render: ({ id }) => (
                    <TableLink to={routes.admin.accountsItem({ id })} />
                ),
                hidden: currentUser.role === 'lc-user',
            },
        ],
        [t],
    )

    return (
        <ModuleLayout>
            {title && <h3>{title}</h3>}
            <div className={s.filter}>
                <Input
                    placeholder={t('common.search')}
                    className="max-w-[350px]"
                    value={searchTerm}
                    onChange={setSearchTerm}
                />
                <Select
                    className="max-w-[300px]"
                    options={Object.entries(userRolesList).map(
                        ([role, keys]) => ({
                            value: role,
                            label: t(keys),
                        }),
                    )}
                    value={selectedRole}
                    onChange={v => setSelectedRole(v as UserRole)}
                    placeholder={t('common.role')}
                    allowClear
                />
                <Select
                    className="max-w-[250px]"
                    options={[
                        { value: 'false', label: t('user.active') },
                        { value: 'true', label: t('user.disabled') },
                    ]}
                    value={JSON.stringify(isDisabled)}
                    onChange={v =>
                        setIsDisabled(
                            v ? (JSON.parse(v) as boolean) : undefined,
                        )
                    }
                    placeholder={t('common.status')}
                    allowClear
                />
            </div>
            <Table<ReferralUser>
                columns={columns}
                data={list}
                loading={isPending}
            />
            <div className={s.pagination}>
                <RowsCountSelect value={pageSize} onChange={setPageSize} />
                <Pagination
                    current={currentPage}
                    onChange={setCurrentPage}
                    total={total}
                    pageSize={pageSize}
                />
            </div>
        </ModuleLayout>
    )
}

interface Props {
    title?: string
    data: PaginationRequestData<ReferralUser>
    searchTerm: string
    setSearchTerm: (v: string) => void
    selectedRole: UserRole | undefined
    setSelectedRole: (v: UserRole | undefined) => void
    isDisabled: boolean | undefined
    setIsDisabled: (v: boolean | undefined) => void
}
