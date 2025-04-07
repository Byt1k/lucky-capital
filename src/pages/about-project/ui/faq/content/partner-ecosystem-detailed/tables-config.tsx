import { TableColumns } from '@/shared/ui/table'
import { useTranslation } from '@/shared/lib/translations'

export const usePartnerEcosystemDetailedColumns = () => {
    const { t } = useTranslation()

    const referralPercentsColumns: TableColumns<ReferralPercentsItem> = [
        {
            name: <p>{t('about.level')}</p>,
            mobileTitleHidden: true,
            className: 'col-span-2',
            key: 'level',
            render: item => <div>{item.level}</div>,
        },
        {
            name: <p>{t('about.investment-percentage')}</p>,
            key: 'percentage',
            render: item => <div>{item.percentage}</div>,
        },
        {
            name: <p>{t('about.adjusting-team-turnover')}</p>,
            key: 'adjustment',
            render: item => <div>{item.adjustment}</div>,
        },
        {
            name: <p>{t('about.example-income')}</p>,
            mobileTitleHidden: true,
            className: 'col-span-2',
            key: 'example',
            render: item =>
                !item.income ? (
                    <div>{t('about.no-income')}</div>
                ) : (
                    <div className="flex flex-col gap-1 items-center">
                        <span style={{ color: '#787878' }}>
                            {t('about.example')}
                        </span>
                        <div className="flex items-center gap-4">
                            <p className="font-semibold">{item.amount}</p>
                            <svg
                                className="max-w-[15px]"
                                xmlns="http://www.w3.org/2000/svg"
                                height="24px"
                                viewBox="0 -960 960 960"
                                width="24px"
                                fill="#353535"
                            >
                                <path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z" />
                            </svg>
                            <p className="font-semibold">{item.income}</p>
                        </div>
                    </div>
                ),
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
            name: <p>{t('about.investment-percentage')}</p>,
            className: 'col-span-2',
            key: 'percentage',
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

    return { referralPercentsColumns, levelsIncomeColumns }
}

export interface ReferralPercentsItem {
    level: string
    percentage: string
    adjustment: string
    amount: string
    income: string
}

export interface LevelsIncomeItem {
    level: string
    percentage: string
    amount: string
    income: string
}
