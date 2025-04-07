import s from './index.module.scss'
import { useTranslation } from '@/shared/lib/translations'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import {
    useCurrentUser,
    getMyReferralsList,
    ReferralsList,
} from '@/entities/user'
import { usePaginationRequest } from '@/shared/lib/pagination-request'
import { useState } from 'react'
import { useDebounceValue } from '@/shared/lib/debounce-value'

export const MyReferralsListPage = () => {
    const { t } = useTranslation()
    const { user } = useCurrentUser()

    const [isDisabled, setIsDisabled] = useState<boolean>()
    const {
        value: searchTerm,
        setValue: setSearchTerm,
        debounceValue: debounceSearchTerm,
    } = useDebounceValue()

    const data = usePaginationRequest(getMyReferralsList, {
        params: {
            isDisabled: isDisabled,
            searchTerm: debounceSearchTerm,
        },
    })

    return (
        <>
            <div className={s.head}>
                <div>
                    <Breadcrumbs
                        items={[<span>{t('user.my-referrals')}</span>]}
                    />
                    <h1>{t('user.my-referrals')}</h1>
                </div>
                <div className={s.info}>
                    <div>
                        <span>{t('user.amount-referrals')}</span>
                        <p>{user.marketing.amountOfReferrals}</p>
                    </div>
                    <div>
                        <span>{t('user.amount-attracted-money')}</span>
                        <p>$ {user.marketing.referralMoney.toMoney()}</p>
                    </div>
                </div>
            </div>
            <ReferralsList
                data={data}
                isDisabled={isDisabled}
                setIsDisabled={setIsDisabled}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
            />
        </>
    )
}
