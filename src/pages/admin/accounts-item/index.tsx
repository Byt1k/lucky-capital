import React, { useState } from 'react'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { useTranslation } from '@/shared/lib/translations'
import s from './index.module.scss'
import { Link, useParams } from 'react-router-dom'
import { routes } from '@/kernel/routes'
import {
    AccountInfo,
    AccountBalances,
    AccountStatus,
    useUser,
    UserRole,
    getAccountReferralsList,
    ReferralsList,
    ReferralUserInfo,
} from '@/entities/user'
import { TransactionType, getAccountTransactions } from '@/entities/transaction'
import { TransactionsList } from '@/features/transaction'
import { RangeDateTimeValue } from '@/shared/ui/datepicker/input-range-datetime'
import { SelectOptionType } from '@/shared/ui/select/select'
import { usePaginationRequest } from '@/shared/lib/pagination-request'
import { dateToTicksUTC } from '@/shared/lib/datetime-converter'
import { useDebounceValue } from '@/shared/lib/debounce-value'

const AccountsItemPage = () => {
    const { t } = useTranslation()
    const { id } = useParams()
    const { user, isPending, refresh } = useUser(id)

    const [selectedRole, setSelectedRole] = useState<UserRole>()
    const [isDisabled, setIsDisabled] = useState<boolean>()
    const {
        value: searchTerm,
        setValue: setSearchTerm,
        debounceValue: debounceSearchTerm,
    } = useDebounceValue()

    const referrals = usePaginationRequest(getAccountReferralsList, {
        params: {
            accountId: user?.id!,
            role: selectedRole,
            isDisabled: isDisabled,
            searchTerm: debounceSearchTerm,
        },
        skip: !user?.id,
        deps: [id],
    })

    const [transactionsDate, setTransactionsDate] =
        useState<RangeDateTimeValue>({
            startDate: null,
            endDate: null,
        })
    const [transactionsTypes, setTransactionsTypes] = useState<
        SelectOptionType[]
    >([])

    const transactions = usePaginationRequest(getAccountTransactions, {
        params: {
            accountId: id!,
            from: dateToTicksUTC(transactionsDate.startDate),
            to: dateToTicksUTC(transactionsDate.endDate, true),
            transactionTypes: transactionsTypes.map(
                opt => opt.value,
            ) as TransactionType[],
        },
        deps: [user]
    })

    return (
        <>
            <div className={s.head}>
                <div>
                    <Breadcrumbs
                        items={[
                            <Link to={routes.admin.accounts()}>
                                {t('user.accounts')}
                            </Link>,
                            <span>{t('user.account-info')}</span>,
                        ]}
                    />
                    <h1>{t('user.account')}</h1>
                </div>

                {!isPending && user && (
                    <ReferralUserInfo
                        referrerId={user.marketing.referrerId}
                        userId={user.id}
                    />
                )}
            </div>

            {isPending && !user ? (
                <p>{t('common.loading')}...</p>
            ) : !user ? (
                <p className="mt-4">{t('user.account-not-found')}</p>
            ) : (
                <>
                    <div className={s.grid}>
                        <div className={s.column}>
                            <AccountInfo user={user} refreshUser={refresh} />
                            {user.role === 'lc-user' && (
                                <AccountStatus user={user} />
                            )}
                        </div>
                        <div className={s.column}>
                            {user.role === 'lc-user' && (
                                <AccountBalances
                                    user={user}
                                    refreshUser={refresh}
                                />
                            )}
                        </div>
                    </div>

                    {user.role === 'lc-user' && (
                        <>
                            <ReferralsList
                                title={t('user.account-referrals')}
                                data={referrals}
                                selectedRole={selectedRole}
                                setSelectedRole={setSelectedRole}
                                isDisabled={isDisabled}
                                setIsDisabled={setIsDisabled}
                                searchTerm={searchTerm}
                                setSearchTerm={setSearchTerm}
                            />

                            <TransactionsList
                                title={t('transactions.account-transactions')}
                                selectedDate={transactionsDate}
                                setSelectedDate={setTransactionsDate}
                                selectedTypes={transactionsTypes}
                                setSelectedTypes={setTransactionsTypes}
                                data={transactions}
                            />
                        </>
                    )}
                </>
            )}
        </>
    )
}

export default AccountsItemPage
