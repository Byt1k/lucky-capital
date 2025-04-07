import s from '../index.module.scss'
import Table from '@/shared/ui/table'
import {
    ReferralPercentsItem,
    LevelsIncomeItem,
    usePartnerEcosystemSimpleColumns,
} from './tables-config'

const referralPercentsData: ReferralPercentsItem[] = [
    {
        level: '1 уровень',
        percentage: '7%',
        amount: '1 000 USD',
        income: '70 USD',
    },
    {
        level: '2 уровень',
        percentage: '5%',
        amount: '2 000 USD',
        income: '100 USD',
    },
    {
        level: '3 уровень',
        percentage: '3%',
        amount: '5 000 USD',
        income: '150 USD',
    },
    {
        level: '4 уровень',
        percentage: '2%',
        amount: '10 000 USD',
        income: '200 USD',
    },
    {
        level: '5 уровень',
        percentage: '1.5%',
        amount: '20 000 USD',
        income: '300 USD',
    },
    {
        level: '6 уровень',
        percentage: '1%',
        amount: '50 000 USD',
        income: '500 USD',
    },
    {
        level: '7 уровень',
        percentage: '0.5%',
        amount: '100 000 USD',
        income: '500 USD',
    },
    {
        level: '8 уровень',
        percentage: '0.5%',
        amount: '200 000 USD',
        income: '1 000 USD',
    },
    {
        level: '9 уровень',
        percentage: '0%',
        amount: '-',
        income: '-',
    },
    {
        level: '10 уровень',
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
        attracted: '1 000 USD',
        income: '100 USD',
    },
    {
        level: 'LC 3',
        amount: '500 USD',
        attracted: '5 000 USD',
        income: '350 USD',
    },
    {
        level: 'LC 4',
        amount: '500 USD',
        attracted: '25 000 USD',
        income: '1 000 USD',
    },
    {
        level: 'LC 5',
        amount: '1 000 USD',
        attracted: '100 000 USD',
        income: '6 000 USD',
    },
    {
        level: 'LC 6',
        amount: '5 000 USD',
        attracted: '500 000 USD',
        income: '30 000 USD',
    },
    {
        level: 'LC 7',
        amount: '10 000 USD',
        attracted: '1 000 000 USD',
        income: '60 000 USD',
    },
    {
        level: 'LC 8',
        amount: '20 000 USD',
        attracted: '3 000 000 USD',
        income: '180 000 USD',
    },
    {
        level: 'LC 9',
        amount: '40 000 USD',
        attracted: '10 000 000 USD',
        income: '360 000 USD',
    },
    {
        level: 'LC 10',
        amount: '60 000 USD',
        attracted: '30 000 000 USD',
        income: '720 000 USD',
    },
]

export const PartnerEcosystemSimpleContentRu = () => {
    const { referralPercentsColumns, levelsIncomeColumns } =
        usePartnerEcosystemSimpleColumns()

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

            <p>Почему это выгодно?</p>

            <ol>
                <li>
                    Прозрачность: Вы видите все начисления в личном кабинете.
                </li>
                <li>
                    Выгода: Чем больше участников в вашей команде, тем выше ваш
                    доход.
                </li>
                <li>
                    Поддержка: Мы предоставляем все инструменты для развития
                    вашей сети.
                </li>
            </ol>
        </>
    )
}
