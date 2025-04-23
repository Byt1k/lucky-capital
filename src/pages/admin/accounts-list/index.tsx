import React, { useMemo, useState, useEffect, useRef } from 'react'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { useTranslation } from '@/shared/lib/translations'
import s from './index.module.scss'
import { usePaginationRequest, PageSize } from '@/shared/lib/pagination-request'
import Pagination, { RowsCountSelect } from '@/shared/ui/pagination'
import ModuleLayout from '@/shared/ui/module-layout'
import Select from '@/shared/ui/select/select'
import { ticksToDate } from '@/shared/lib/datetime-converter'
import {
    getAccountsList,
    UserByList,
    UserRole,
    userRolesList,
    useCurrentUser
} from '@/entities/user'
import Table, { TableColumns } from '@/shared/ui/table'
import Tag from '@/shared/ui/tag'
import { routes } from '@/kernel/routes'
import { useDebounceValue } from '@/shared/lib/debounce-value'
import Input from '@/shared/ui/input'
import TableLink from '@/shared/ui/table/table-link'
import { Link, useSearchParams } from 'react-router-dom'
import Button from '@/shared/ui/button'
import { svgIcons } from '@/shared/lib/svgIcons'

const AccountsListPage = () => {
    const { t } = useTranslation()
    const { user } = useCurrentUser()
    const [searchParams, setSearchParams] = useSearchParams()
    
    // Get initial page and page size from URL params or use defaults
    const initialPage = parseInt(searchParams.get('page') || '1', 10)
    const initialPageSize = parseInt(searchParams.get('pageSize') || '10', 10) as PageSize
    
    const [selectedRole, setSelectedRole] = useState<UserRole | undefined>(searchParams.get('role') as UserRole || 'lc-user')
    const [isDisabled, setIsDisabled] = useState<boolean | undefined>(searchParams.get('isDisabled') === 'true' || false)
    const {
        value: prompt,
        setValue: setPrompt,
        debounceValue: debouncePrompt,
    } = useDebounceValue(searchParams.get('searchTerm') || '')
    
    // Use refs to track URL updates from different sources
    const isUpdatingFromPaginationRef = useRef(false);
    const isUpdatingFromSearchRef = useRef(false);
    const isUpdatingFromRoleRef = useRef(false);
    const isUpdatingFromDisabledRef = useRef(false);

    useEffect(() => {
        if (isUpdatingFromPaginationRef.current || isUpdatingFromSearchRef.current || 
            isUpdatingFromRoleRef.current || isUpdatingFromDisabledRef.current) {
            isUpdatingFromPaginationRef.current = false;
            isUpdatingFromSearchRef.current = false;
            isUpdatingFromRoleRef.current = false;
            isUpdatingFromDisabledRef.current = false;
            return;
        }
        
        setSearchParams({
            role: selectedRole,
            isDisabled: JSON.stringify(isDisabled),
            searchTerm: debouncePrompt,
            page: currentPage.toString(),
            pageSize: pageSize.toString(),
        })
    }, [selectedRole, isDisabled, debouncePrompt, setSearchParams])

    // Update searchTerm in URL as user types
    useEffect(() => {
        isUpdatingFromSearchRef.current = true;
        setSearchParams(prev => {
            const newParams = new URLSearchParams(prev);
            newParams.set('searchTerm', prompt);
            return newParams;
        });
    }, [prompt, setSearchParams]);
    
    // Update role filter in URL immediately when changed
    useEffect(() => {
        isUpdatingFromRoleRef.current = true;
        setSearchParams(prev => {
            const newParams = new URLSearchParams(prev);
            if (selectedRole) {
                newParams.set('role', selectedRole);
            } else {
                newParams.delete('role');
            }
            return newParams;
        });
    }, [selectedRole, setSearchParams]);
    
    // Update isDisabled filter in URL immediately when changed
    useEffect(() => {
        isUpdatingFromDisabledRef.current = true;
        setSearchParams(prev => {
            const newParams = new URLSearchParams(prev);
            if (isDisabled !== undefined) {
                newParams.set('isDisabled', JSON.stringify(isDisabled));
            } else {
                newParams.delete('isDisabled');
            }
            return newParams;
        });
    }, [isDisabled, setSearchParams]);

    const {
        list,
        total,
        pageSize,
        setPageSize,
        currentPage,
        setCurrentPage,
        isPending,
    } = usePaginationRequest(getAccountsList, {
        params: {
            role: selectedRole,
            isDisabled: isDisabled,
            searchTerm: debouncePrompt,
        },
        initialPage,
        initialPageSize,
    })
    
    // Handle pagination changes separately to avoid circular updates
    useEffect(() => {
        isUpdatingFromPaginationRef.current = true;
        setSearchParams(prev => {
            const newParams = new URLSearchParams(prev);
            newParams.set('page', currentPage.toString());
            newParams.set('pageSize', pageSize.toString());
            return newParams;
        });
    }, [currentPage, pageSize, setSearchParams]);

    const columns = useMemo(
        (): TableColumns<UserByList> => [
            {
                name: t('common.id'),
                key: 'id',
                dataIndex: 'accountId',
                className: s.column,
            },
            {
                name: t('user.user'),
                key: 'user',
                mobileTitleHidden: true,
                className: s.descriptionColumn,
                render: user => (
                    <div className={s.description}>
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
                name: t('common.registration-date'),
                key: 'register-date',
                className: s.column,
                render: user => (
                    <span className="whitespace-pre-wrap">
                        {ticksToDate(user.createdAtUtc, 'datetime')}
                    </span>
                ),
            },
            {
                name: `${t('balances.balance')} Pro`,
                key: 'pro',
                className: s.column,
                render: user => `$ ${user.balance.pro?.toMoney() || 0}`,
            },
            {
                name: `${t('balances.balance')} Classic`,
                key: 'classic',
                className: s.column,
                render: user => `$ ${user.balance.classic?.toMoney() || 0}`,
            },
            {
                name: t('user.amount-attracted-money'),
                key: 'income',
                className: s.attractedMoneyColumn,
                render: ({ marketing }) => `$ ${marketing.amountOfReferralsMoneyByMarketingPlan.toMoney()}`,
            },
            {
                name: t('user.amount-referrals'),
                key: 'referrals',
                className: s.amountReferralsColumn,
                render: ({ marketing }) => marketing.amountOfReferrals,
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
                render: ({ id }) => {
                    const returnUrl = encodeURIComponent(
                        `${routes.admin.accounts()}?${searchParams.toString()}`
                    );
                    const accountUrl = `${routes.admin.accountsItem({ id })}?returnUrl=${returnUrl}`;
                    return <TableLink to={accountUrl} />;
                },
            },
        ],
        [t, searchParams],
    )

    return (
        <>
            <Breadcrumbs items={[<span>{t('user.accounts')}</span>]} />

            <div className={s.head}>
                <h1>{t('user.accounts')}</h1>

                {user.role !== 'lc-accountant' && (
                    <Link to={routes.admin.accountEditor()}>
                        <Button asChild>
                            {svgIcons.plus}
                            {t('user.create-user')}
                        </Button>
                    </Link>
                )}
            </div>

            <ModuleLayout className={s.wrapper}>
                <div className={s.filter}>
                    <Input
                        placeholder={t('common.search')}
                        className="max-w-[350px]"
                        value={prompt}
                        onChange={setPrompt}
                        allowClear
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

                <Table<UserByList>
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
        </>
    )
}

export default AccountsListPage
