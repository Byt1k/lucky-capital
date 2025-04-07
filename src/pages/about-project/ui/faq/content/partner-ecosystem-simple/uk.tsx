import s from '../index.module.scss'
import Table from '@/shared/ui/table'
import {
    ReferralPercentsItem,
    LevelsIncomeItem,
    usePartnerEcosystemSimpleColumns,
} from './tables-config'

const referralPercentsData: ReferralPercentsItem[] = [
    {
        level: '1 рівень',
        percentage: '7%',
        amount: '1 000 USD',
        income: '70 USD',
    },
    {
        level: '2 рівень',
        percentage: '5%',
        amount: '2 000 USD',
        income: '100 USD',
    },
    {
        level: '3 рівень',
        percentage: '3%',
        amount: '5 000 USD',
        income: '150 USD',
    },
    {
        level: '4 рівень',
        percentage: '2%',
        amount: '10 000 USD',
        income: '200 USD',
    },
    {
        level: '5 рівень',
        percentage: '1.5%',
        amount: '20 000 USD',
        income: '300 USD',
    },
    {
        level: '6 рівень',
        percentage: '1%',
        amount: '50 000 USD',
        income: '500 USD',
    },
    {
        level: '7 рівень',
        percentage: '0.5%',
        amount: '100 000 USD',
        income: '500 USD',
    },
    {
        level: '8 рівень',
        percentage: '0.5%',
        amount: '200 000 USD',
        income: '1 000 USD',
    },
    {
        level: '9 рівень',
        percentage: '0%',
        amount: '-',
        income: '-',
    },
    {
        level: '10 рівень',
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

export const PartnerEcosystemSimpleContentUk = () => {
    const { referralPercentsColumns, levelsIncomeColumns } =
        usePartnerEcosystemSimpleColumns()

    return (
        <>
            <p>Як працює програма?</p>

            <ol>
                <li>
                    Ви запрошуєте учасників у проєкт і заробляєте відсоток від
                    їхніх інвестицій.
                </li>
                <li>
                    Ваші реферали також запрошують інших учасників, і ви
                    отримуєте дохід до 10 рівнів у глибину.
                </li>
                <li>Дохід збільшується з ростом обороту вашої команди.</li>
            </ol>

            <p className={s.title}>Реферальні відсотки за рівнями</p>

            <Table<ReferralPercentsItem>
                className={s.table}
                columns={referralPercentsColumns}
                data={referralPercentsData}
            />

            <p className={s.title}>Рівні LC та їхні винагороди</p>

            <Table<LevelsIncomeItem>
                className={s.table}
                columns={levelsIncomeColumns}
                data={levelsIncomeData}
            />

            <p>Чому це вигідно?</p>

            <ol>
                <li>
                    Прозорість: Ви бачите всі нарахування у своєму особистому
                    кабінеті.
                </li>
                <li>
                    Вигода: Чим більше учасників у вашій команді, тим вищий ваш
                    дохід.
                </li>
                <li>
                    Підтримка: Ми надаємо всі інструменти для розвитку вашої
                    мережі.
                </li>
            </ol>
        </>
    )
}
