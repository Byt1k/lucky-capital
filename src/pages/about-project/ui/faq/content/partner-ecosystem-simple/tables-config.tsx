import { TableColumns } from '@/shared/ui/table'
import { useTranslation } from '@/shared/lib/translations'

export const usePartnerEcosystemSimpleColumns = () => {
    const { t } = useTranslation()

    const referralPercentsColumns: TableColumns<ReferralPercentsItem> = [
        {
            name: <p>{t('about.level')}</p>,
            key: 'level',
            mobileTitleHidden: true,
            className: 'col-span-2',
            render: item => <div>{item.level}</div>,
        },
        {
            name: <p>{t('about.investment-percentage')}</p>,
            key: 'percentage',
            className: 'col-span-2',
            render: item => <div>{item.percentage}</div>,
        },
        {
            name: <p>{t('about.example-invest')}</p>,
            key: 'amount',
            render: item => <div>{item.amount}</div>,
        },
        {
            name: <p>{t('about.your-income')}</p>,
            key: 'income',
            render: item => <div>{item.income}</div>,
        },
    ]

    const levelsIncomeColumns: TableColumns<LevelsIncomeItem> = [
        {
            name: <p>{t('about.level')}</p>,
            mobileTitleHidden: true,
            className: 'col-span-2',
            key: 'level',
            render: item => <div>{item.level}</div>,
        },
        {
            name: <p>{t('about.invest-balance')}</p>,
            className: 'col-span-2',
            key: 'percentage',
            render: item => <div>{item.amount}</div>,
        },
        {
            name: <p>{t('about.attracted-team-amount')}</p>,
            key: 'amount',
            render: item => <div>{item.attracted}</div>,
        },
        {
            name: <p>{t('about.one-time-bonus')}</p>,
            key: 'income',
            render: item => <div>{item.income}</div>,
        },
    ]

    return { referralPercentsColumns, levelsIncomeColumns }
}

export interface ReferralPercentsItem {
    level: string
    percentage: string
    amount: string
    income: string
}

export interface LevelsIncomeItem {
    level: string
    amount: string
    attracted: string
    income: string
}
