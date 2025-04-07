import s from './index.module.scss'
import { useTranslation } from '@/shared/lib/translations'
import Breadcrumbs from '@/shared/ui/breadcrumbs'
import {
    useCurrentUser,
    getMyReferralsList,
    ReferralsList,
    UserRole,
} from '@/entities/user'
import { usePaginationRequest } from '@/shared/lib/pagination-request'
import { useState } from 'react'
import { useDebounceValue } from '@/shared/lib/debounce-value'

export const MyReferralsListPage = () => {
    const { t } = useTranslation()
    const { user } = useCurrentUser()

    const [selectedRole, setSelectedRole] = useState<UserRole>()
    const [isDisabled, setIsDisabled] = useState<boolean>()
    const {
        value: searchTerm,
        setValue: setSearchTerm,
        debounceValue: debounceSearchTerm,
    } = useDebounceValue()

    const data = usePaginationRequest(getMyReferralsList, {
        params: {
            role: selectedRole,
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
                selectedRole={selectedRole}
                setSelectedRole={setSelectedRole}
                isDisabled={isDisabled}
                setIsDisabled={setIsDisabled}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
            />
        </>
    )
}
