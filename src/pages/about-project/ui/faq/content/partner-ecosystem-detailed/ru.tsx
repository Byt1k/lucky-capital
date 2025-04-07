import s from '../index.module.scss'
import Table from '@/shared/ui/table'
import {
    ReferralPercentsItem,
    LevelsIncomeItem,
    usePartnerEcosystemDetailedColumns,
} from './tables-config'

const referralPercentsData: ReferralPercentsItem[] = [
    {
        level: 'Реферал 1 уровня',
        percentage: '7%',
        adjustment: '100%',
        amount: '1 000 USD',
        income: '70 USD',
    },
    {
        level: 'Реферал 2 уровня',
        percentage: '5%',
        adjustment: '75%',
        amount: '2 000 USD',
        income: '100 USD',
    },
    {
        level: 'Реферал 3 уровня',
        percentage: '3%',
        adjustment: '60%',
        amount: '5 000 USD',
        income: '150 USD',
    },
    {
        level: 'Реферал 4 уровня',
        percentage: '2%',
        adjustment: '50%',
        amount: '10 000 USD',
        income: '200 USD',
    },
    {
        level: 'Реферал 5 уровня',
        percentage: '1.5%',
        adjustment: '40%',
        amount: '20 000 USD',
        income: '300 USD',
    },
    {
        level: 'Реферал 6 уровня',
        percentage: '1%',
        adjustment: '30%',
        amount: '50 000 USD',
        income: '500 USD',
    },
    {
        level: 'Реферал 7 уровня',
        percentage: '0.5%',
        adjustment: '20%',
        amount: '100 000 USD',
        income: '500 USD',
    },
    {
        level: 'Реферал 8 уровня',
        percentage: '0.5%',
        adjustment: '10%',
        amount: '200 000 USD',
        income: '1 000 USD',
    },
    {
        level: 'Реферал 9 уровня',
        percentage: '0%',
        adjustment: '10%',
        amount: '',
        income: '',
    },
    {
        level: 'Реферал 10 уровня',
        percentage: '0%',
        adjustment: '0%',
        amount: '',
        income: '',
    },
]

const levelsIncomeData: LevelsIncomeItem[] = [
    {
        level: 'LC 1',
        percentage: '500 USD',
        amount: '0 USD',
        income: '0 USD',
    },
    {
        level: 'LC 2',
        percentage: '500 USD',
        amount: '1 000 USD',
        income: '100 USD',
    },
    {
        level: 'LC 3',
        percentage: '500 USD',
        amount: '5 000 USD',
        income: '350 USD',
    },
    {
        level: 'LC 4',
        percentage: '500 USD',
        amount: '25 000 USD',
        income: '1 000 USD',
    },
    {
        level: 'LC 5',
        percentage: '1 000 USD',
        amount: '100 000 USD',
        income: '6 000 USD',
    },
    {
        level: 'LC 6',
        percentage: '5 000 USD',
        amount: '500 000 USD',
        income: '30 000 USD',
    },
    {
        level: 'LC 7',
        percentage: '10 000 USD',
        amount: '1 000 000 USD',
        income: '60 000 USD',
    },
    {
        level: 'LC 8',
        percentage: '20 000 USD',
        amount: '3 000 000 USD',
        income: '180 000 USD',
    },
    {
        level: 'LC 9',
        percentage: '40 000 USD',
        amount: '10 000 000 USD',
        income: '360 000 USD',
    },
    {
        level: 'LC 10',
        percentage: '60 000 USD',
        amount: '30 000 000 USD',
        income: '720 000 USD',
    },
]

export const PartnerEcosystemDetailedContentRu = () => {
    const { referralPercentsColumns, levelsIncomeColumns } =
        usePartnerEcosystemDetailedColumns()

    return (
        <>
            <p>Как работает программа?</p>

            <ol>
                <li>
                    Вы приглашаете участников в проект и зарабатываете процент
                    от их инвестиций.
                </li>
                <li>
                    Ваши рефералы также приглашают других участников, и вы
                    получаете доход до 10 уровней в глубину.
                </li>
                <li>Доход увеличивается с ростом оборота вашей команды.</li>
            </ol>

            <p className={s.title}>Реферальные проценты по уровням</p>

            <Table<ReferralPercentsItem>
                className={s.table}
                columns={referralPercentsColumns}
                data={referralPercentsData}
            />

            <p className={s.title}>Уровни LC и их вознаграждения</p>

            <Table<LevelsIncomeItem>
                className={s.table}
                columns={levelsIncomeColumns}
                data={levelsIncomeData}
            />
        </>
    )
}
