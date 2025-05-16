import { formatQueryParams } from '../shared/lib/formatQueryParams'

export const routes = {
    signUp: (params?: { referralCode?: string }) =>
        '/sign-up' + formatQueryParams(params),
    home: () => '/',
    settings: () => '/profile',
    aboutProject: () => '/about',
    user: {
        createPaymentDetail: () => '/user/create-payment-detail',
        withdrawals: () => '/user/withdrawals',
        withdrawalsItem: (params?: { id: string }) =>
            routeReplacer('/user/withdrawals/:id', params),
        createWithdraw: () => '/user/withdrawals/create',
        topUpBalance: () => '/user/top-up-balance',
        manualTopUpBalance: () => '/user/top-up-balance/manual',
        transactions: () => '/user/transactions',
        charity: () => '/user/charity',
        createCharityTicket: () => '/user/charity/create',
        charityTicket: (params?: { id: string }) =>
            routeReplacer(`/user/charity/:id`, params),
        referrals: () => '/user/referrals',
    },
    admin: {
        createSystemTransaction: () => '/admin/system-transactions/create',
        generateSystemPayment: () => '/admin/system-payments/generate',
        withdrawals: () => '/admin/withdrawals',
        withdrawalsItem: (params?: { id: string }) =>
            routeReplacer('/admin/withdrawals/:id', params),
        accounts: () => '/admin/accounts',
        accountsItem: (params?: { id: string }) =>
            routeReplacer('/admin/accounts/:id', params),
        accountEditor: (params?: { id: string }) =>
            '/admin/accounts/editor' + formatQueryParams(params),
        transactions: () => '/admin/transactions',
        charity: () => '/admin/charity',
        charityTicket: (params?: { id: string }) =>
            routeReplacer(`/admin/charity/:id`, params),
    },
    external: {
        support: () => 'https://t.me/+zqRWyUL0tSZiMzZi',
        tgPrivateGroup: () => 'https://t.me/+U-cMpuigbZQ2MmVi',
        education: () => 'https://t.me/+cDnxUwePdntlZTgy',
        tradingSignals: () => 'https://t.me/+MZNbIdw6AeZlMGJi',
        tgChannel: () => 'https://t.me/luckycapital_official',
        instagram: () => 'https://www.instagram.com/mr.lucky_andrey/',
        tikTok: () =>
            'https://www.tiktok.com/@andrey_4151?_t=ZN-8uphenDzEhi&_r=1',
        tgAccountant: () => 'https://t.me/HelgaFinance ',
    },
}

function routeReplacer(route: string, params?: Record<string, string>): string {
    let result = route

    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            result = result.replace(`:${key}`, value)
        })
    }

    return result
}

const { host, protocol } = window.location
export const hostname = `${protocol}//${host}`
