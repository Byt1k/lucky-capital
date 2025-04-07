import s from '../index.module.scss'
import Table from '@/shared/ui/table'
import {
    ReferralPercentsItem,
    LevelsIncomeItem,
    usePartnerEcosystemSimpleColumns,
} from './tables-config'

const referralPercentsData: ReferralPercentsItem[] = [
    {
        level: 'स्तर 1',
        percentage: '7%',
        amount: '1 000 USD',
        income: '70 USD',
    },
    {
        level: 'स्तर 2',
        percentage: '5%',
        amount: '2 000 USD',
        income: '100 USD',
    },
    {
        level: 'स्तर 3',
        percentage: '3%',
        amount: '5 000 USD',
        income: '150 USD',
    },
    {
        level: 'स्तर 4',
        percentage: '2%',
        amount: '10 000 USD',
        income: '200 USD',
    },
    {
        level: 'स्तर 5',
        percentage: '1.5%',
        amount: '20 000 USD',
        income: '300 USD',
    },
    {
        level: 'स्तर 6',
        percentage: '1%',
        amount: '50 000 USD',
        income: '500 USD',
    },
    {
        level: 'स्तर 7',
        percentage: '0.5%',
        amount: '100 000 USD',
        income: '500 USD',
    },
    {
        level: 'स्तर 8',
        percentage: '0.5%',
        amount: '200 000 USD',
        income: '1 000 USD',
    },
    {
        level: 'स्तर 9',
        percentage: '0%',
        amount: '-',
        income: '-',
    },
    {
        level: 'स्तर 10',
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

export const PartnerEcosystemSimpleContentHi = () => {
    const { referralPercentsColumns, levelsIncomeColumns } =
        usePartnerEcosystemSimpleColumns()

    return (
        <>
            <p>कार्यक्रम कैसे काम करता है?</p>

            <ol>
                <li>
                    आप परियोजना में प्रतिभागियों को आमंत्रित करते हैं और उनके
                    निवेश का एक प्रतिशत कमाते हैं।
                </li>
                <li>
                    आपके रेफरल भी अन्य प्रतिभागियों को आमंत्रित करते हैं, और आप
                    10 स्तरों तक आय प्राप्त करते हैं।
                </li>
                <li>
                    जैसे-जैसे आपकी टीम की टर्नओवर बढ़ती है, आपकी आय भी बढ़ती है।
                </li>
            </ol>

            <p className={s.title}>रेफरल स्तरों के अनुसार प्रतिशत</p>

            <Table<ReferralPercentsItem>
                className={s.table}
                columns={referralPercentsColumns}
                data={referralPercentsData}
            />

            <p className={s.title}>LC स्तर और उनके पुरस्कार</p>

            <Table<LevelsIncomeItem>
                className={s.table}
                columns={levelsIncomeColumns}
                data={levelsIncomeData}
            />

            <p>यह लाभदायक क्यों है?</p>

            <ol>
                <li>
                    पारदर्शिता: आप अपने खाते में सभी अर्जित आय को देख सकते हैं।
                </li>
                <li>
                    लाभ: आपकी टीम में जितने अधिक प्रतिभागी होंगे, आपकी आय उतनी
                    ही अधिक होगी।
                </li>
                <li>
                    समर्थन: हम आपकी नेटवर्क को विकसित करने के लिए सभी आवश्यक
                    उपकरण प्रदान करते हैं।
                </li>
            </ol>
        </>
    )
}
