import s from '../index.module.scss'
import Table from '@/shared/ui/table'
import {
    ReferralPercentsItem,
    LevelsIncomeItem,
    usePartnerEcosystemDetailedColumns,
} from './tables-config'

const referralPercentsData: ReferralPercentsItem[] = [
    {
        level: 'रेफरल स्तर 1',
        percentage: '7%',
        adjustment: '100%',
        amount: '1 000 USD',
        income: '70 USD',
    },
    {
        level: 'रेफरल स्तर 2',
        percentage: '5%',
        adjustment: '75%',
        amount: '2 000 USD',
        income: '100 USD',
    },
    {
        level: 'रेफरल स्तर 3',
        percentage: '3%',
        adjustment: '60%',
        amount: '5 000 USD',
        income: '150 USD',
    },
    {
        level: 'रेफरल स्तर 4',
        percentage: '2%',
        adjustment: '50%',
        amount: '10 000 USD',
        income: '200 USD',
    },
    {
        level: 'रेफरल स्तर 5',
        percentage: '1.5%',
        adjustment: '40%',
        amount: '20 000 USD',
        income: '300 USD',
    },
    {
        level: 'रेफरल स्तर 6',
        percentage: '1%',
        adjustment: '30%',
        amount: '50 000 USD',
        income: '500 USD',
    },
    {
        level: 'रेफरल स्तर 7',
        percentage: '0.5%',
        adjustment: '20%',
        amount: '100 000 USD',
        income: '500 USD',
    },
    {
        level: 'रेफरल स्तर 8',
        percentage: '0.5%',
        adjustment: '10%',
        amount: '200 000 USD',
        income: '1 000 USD',
    },
    {
        level: 'रेफरल स्तर 9',
        percentage: '0%',
        adjustment: '10%',
        amount: '',
        income: '',
    },
    {
        level: 'रेफरल स्तर 10',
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

export const PartnerEcosystemDetailedContentHi = () => {
    const { referralPercentsColumns, levelsIncomeColumns } =
        usePartnerEcosystemDetailedColumns()

    return (
        <>
            <p>कार्यक्रम कैसे काम करता है?</p>

            <ol>
                <li>
                    आप परियोजना में प्रतिभागियों को आमंत्रित करते हैं और उनके
                    निवेश का प्रतिशत कमाते हैं।
                </li>
                <li>
                    आपके रेफरल भी अन्य प्रतिभागियों को आमंत्रित करते हैं, और आप
                    10 स्तरों तक आय प्राप्त करते हैं।
                </li>
                <li>
                    जैसे-जैसे आपकी टीम का व्यापार बढ़ता है, आपकी आय भी बढ़ती है।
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
        </>
    )
}
