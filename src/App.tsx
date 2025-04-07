import { Route, Routes } from 'react-router-dom'
import { routes } from '@/kernel/routes'
import SignUpPage from '@/pages/sign-up'
import HomePage from '@/pages/home-page'
import SettingsPage from '@/pages/settings-page'
import CreatePaymentDetailPage from '@/pages/user/create-payment-detail'
import UserWithdrawalsPage from '@/pages/user/withdraw-list'
import CreateWithdrawPage from '@/pages/user/create-withdraw'
import UserWithdrawItemPage from '@/pages/user/withdraw-item'
import { useKeycloak } from '@react-keycloak/web'
import { useLayoutEffect, useState } from 'react'
import { CurrentUserContext, UserEntity, getMe } from '@/entities/user'
import { ToastContainer } from 'react-toastify'
import { AdminLayout, PrivateLayout, UserLayout } from '@/features/layout'
import CreateSystemTransactionPage from '@/pages/admin/create-system-transaction'
import AboutProjectPage from '@/pages/about-project'
import AllWithdrawalsPage from '@/pages/admin/all-withdraws-list'
import AllWithdrawalsItemPage from '@/pages/admin/all-withdraws-item'
import AccountsListPage from '@/pages/admin/accounts-list'
import AccountsItemPage from '@/pages/admin/accounts-item'
import GenerateSystemPaymentPage from '@/pages/admin/generate-system-payments'
import UserTransactionsHistoryPage from '@/pages/user/transactions-list'
import AdminTransactionsHistoryPage from '@/pages/admin/transactions-list'
import TopUpBalancePage from '@/pages/user/top-up-balance'
import UserCharityPage from '@/pages/user/charity-list'
import CreateCharityTicketPage from '@/pages/user/create-charity-ticket'
import UserCharityTicketPage from '@/pages/user/charity-ticket'
import AdminCharityPage from '@/pages/admin/charity-list'
import AdminCharityTicketPage from '@/pages/admin/charity-ticket'
import { MyReferralsListPage } from '@/pages/user/referrals-list'
import AccountEditorPage from '@/pages/admin/account-editor'
import { useTranslation } from '@/shared/lib/translations'
import { changeLocale } from '@/store/slices/locale'
import { useAppDispatch } from '@/store/hooks'
import ManualTopUpBalancePage from '@/pages/user/manual-top-up-balance'

const App = () => {
    const dispatch = useAppDispatch()
    const { t } = useTranslation()
    const [currentUser, setCurrentUser] = useState<UserEntity | null>(null)
    const [isFetching, setIsFetching] = useState(true)

    const { initialized } = useKeycloak()

    useLayoutEffect(() => {
        if (!initialized) return

        getMe()
            .then(res => {
                setCurrentUser(res)
                dispatch(changeLocale(res.preferredCulture))
            })
            .catch(() => setCurrentUser(null))
            .finally(() => setIsFetching(false))
    }, [initialized])

    if (isFetching) {
        return <p>{t('common.loading')}...</p>
    }

    return (
        <CurrentUserContext.Provider value={{ currentUser, setCurrentUser }}>
            <Routes>
                <Route path={routes.signUp()} element={<SignUpPage />} />

                <Route element={<PrivateLayout />}>
                    <Route path={routes.home()} element={<HomePage />} />
                    <Route
                        path={routes.settings()}
                        element={<SettingsPage />}
                    />
                    <Route
                        path={routes.aboutProject()}
                        element={<AboutProjectPage />}
                    />

                    <Route element={<UserLayout />}>
                        <Route
                            path={routes.user.createPaymentDetail()}
                            element={<CreatePaymentDetailPage />}
                        />
                        <Route
                            path={routes.user.withdrawals()}
                            element={<UserWithdrawalsPage />}
                        />
                        <Route
                            path={routes.user.withdrawalsItem()}
                            element={<UserWithdrawItemPage />}
                        />
                        <Route
                            path={routes.user.createWithdraw()}
                            element={<CreateWithdrawPage />}
                        />
                        <Route
                            path={routes.user.topUpBalance()}
                            element={<TopUpBalancePage />}
                        />
                        <Route
                            path={routes.user.manualTopUpBalance()}
                            element={<ManualTopUpBalancePage />}
                        />
                        <Route
                            path={routes.user.transactions()}
                            element={<UserTransactionsHistoryPage />}
                        />
                        <Route
                            path={routes.user.charity()}
                            element={<UserCharityPage />}
                        />
                        <Route
                            path={routes.user.charityTicket()}
                            element={<UserCharityTicketPage />}
                        />
                        <Route
                            path={routes.user.createCharityTicket()}
                            element={<CreateCharityTicketPage />}
                        />
                        <Route
                            path={routes.user.referrals()}
                            element={<MyReferralsListPage />}
                        />
                    </Route>

                    <Route element={<AdminLayout />}>
                        <Route
                            path={routes.admin.createSystemTransaction()}
                            element={<CreateSystemTransactionPage />}
                        />
                        <Route
                            path={routes.admin.generateSystemPayment()}
                            element={<GenerateSystemPaymentPage />}
                        />
                        <Route
                            path={routes.admin.withdrawals()}
                            element={<AllWithdrawalsPage />}
                        />
                        <Route
                            path={routes.admin.withdrawalsItem()}
                            element={<AllWithdrawalsItemPage />}
                        />
                        <Route
                            path={routes.admin.accounts()}
                            element={<AccountsListPage />}
                        />
                        <Route
                            path={routes.admin.accountsItem()}
                            element={<AccountsItemPage />}
                        />
                        <Route
                            path={routes.admin.accountEditor()}
                            element={<AccountEditorPage />}
                        />
                        <Route
                            path={routes.admin.transactions()}
                            element={<AdminTransactionsHistoryPage />}
                        />
                        <Route
                            path={routes.admin.charity()}
                            element={<AdminCharityPage />}
                        />
                        <Route
                            path={routes.admin.charityTicket()}
                            element={<AdminCharityTicketPage />}
                        />
                    </Route>
                </Route>

                <Route path={'/*'} element={'404'} />
            </Routes>
            <ToastContainer position="top-right" />
        </CurrentUserContext.Provider>
    )
}

export default App
