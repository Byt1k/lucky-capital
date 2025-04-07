import s from '../index.module.scss'
import Table from '@/shared/ui/table'
import {
    ReferralPercentsItem,
    LevelsIncomeItem,
    usePartnerEcosystemSimpleColumns,
} from './tables-config'

const referralPercentsData: ReferralPercentsItem[] = [
    {
        level: 'Level 1',
        percentage: '7%',
        amount: '1,000 USD',
        income: '70 USD',
    },
    {
        level: 'Level 2',
        percentage: '5%',
        amount: '2,000 USD',
        income: '100 USD',
    },
    {
        level: 'Level 3',
        percentage: '3%',
        amount: '5,000 USD',
        income: '150 USD',
    },
    {
        level: 'Level 4',
        percentage: '2%',
        amount: '10,000 USD',
        income: '200 USD',
    },
    {
        level: 'Level 5',
        percentage: '1.5%',
        amount: '20,000 USD',
        income: '300 USD',
    },
    {
        level: 'Level 6',
        percentage: '1%',
        amount: '50,000 USD',
        income: '500 USD',
    },
    {
        level: 'Level 7',
        percentage: '0.5%',
        amount: '100,000 USD',
        income: '500 USD',
    },
    {
        level: 'Level 8',
        percentage: '0.5%',
        amount: '200,000 USD',
        income: '1,000 USD',
    },
    {
        level: 'Level 9',
        percentage: '0%',
        amount: '-',
        income: '-',
    },
    {
        level: 'Level 10',
        percentage: '0%',
        amount: '-',
        income: '-',
    },
]

const levelsIncomeData: LevelsIncomeItem[] = [
    {
        level: 'LC 1',
        amount: '500 USD',
        attracted: '0 USD',
        income: '0 USD',
    },
    {
        level: 'LC 2',
        amount: '500 USD',
        attracted: '1,000 USD',
        income: '100 USD',
    },
    {
        level: 'LC 3',
        amount: '500 USD',
        attracted: '5,000 USD',
        income: '350 USD',
    },
    {
        level: 'LC 4',
        amount: '500 USD',
        attracted: '25,000 USD',
        income: '1,000 USD',
    },
    {
        level: 'LC 5',
        amount: '1,000 USD',
        attracted: '100,000 USD',
        income: '6,000 USD',
    },
    {
        level: 'LC 6',
        amount: '5,000 USD',
        attracted: '500,000 USD',
        income: '30,000 USD',
    },
    {
        level: 'LC 7',
        amount: '10,000 USD',
        attracted: '1,000,000 USD',
        income: '60,000 USD',
    },
    {
        level: 'LC 8',
        amount: '20,000 USD',
        attracted: '3,000,000 USD',
        income: '180,000 USD',
    },
    {
        level: 'LC 9',
        amount: '40,000 USD',
        attracted: '10,000,000 USD',
        income: '360,000 USD',
    },
    {
        level: 'LC 10',
        amount: '60,000 USD',
        attracted: '30,000,000 USD',
        income: '720,000 USD',
    },
]

export const PartnerEcosystemSimpleContentEn = () => {
    const { referralPercentsColumns, levelsIncomeColumns } =
        usePartnerEcosystemSimpleColumns()

    return (
        <>
            <p>How does the program work?</p>

            <ol>
                <li>
                    You invite participants to the project and earn a percentage
                    of their investments.
                </li>
                <li>
                    Your referrals also invite other participants, and you
                    receive income up to 10 levels deep.
                </li>
                <li>Income increases as your team turnover grows.</li>
            </ol>

            <p className={s.title}>Referral Percentages by Level</p>

            <Table<ReferralPercentsItem>
                className={s.table}
                columns={referralPercentsColumns}
                data={referralPercentsData}
            />

            <p className={s.title}>LC Levels and Their Rewards</p>

            <Table<LevelsIncomeItem>
                className={s.table}
                columns={levelsIncomeColumns}
                data={levelsIncomeData}
            />

            <p>Why is this beneficial?</p>

            <ol>
                <li>
                    Transparency: You can see all earnings in your personal
                    account.
                </li>
                <li>
                    Profitability: The more participants in your team, the
                    higher your income.
                </li>
                <li>
                    Support: We provide all the tools you need to grow your
                    network.
                </li>
            </ol>
        </>
    )
}
