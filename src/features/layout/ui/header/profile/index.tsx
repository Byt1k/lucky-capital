import s from './index.module.scss'
import { svgIcons } from '@/shared/lib/svgIcons'
import classNames from 'classnames'
import { Link, useLocation } from 'react-router-dom'
import Button from '@/shared/ui/button'
import { useClickOutside } from '@/shared/lib/click-outside'
import { routes } from '@/kernel/routes'
import { useKeycloak } from '@react-keycloak/web'
import { useCurrentUser } from '@/entities/user'
import React, { useEffect } from 'react'
import { useTranslation } from '@/shared/lib/translations'

export const UserProfile: React.FC<Props> = ({ className }) => {
    const { t } = useTranslation()
    const { ref, active, setActive } = useClickOutside()
    const { keycloak } = useKeycloak()
    const { user } = useCurrentUser()
    const { pathname } = useLocation()

    useEffect(() => {
        if (active) {
            setActive(false)
        }
    }, [pathname])

    return (
        <div
            className={classNames(s.profile, { [s.opened]: active }, className)}
            ref={ref}
        >
            <div className={s.head} onClick={() => setActive(prev => !prev)}>
                <div className={s.status}>LC {user.marketing.accountLevel}</div>
                <div>
                    <p>{user.name}</p>
                    <span>{user.email}</span>
                </div>
                {svgIcons.dropdownArrow}
            </div>
            <div className={s.dropdown}>
                <div className={s.item}>
                    <span>ID</span>
                    <p>{user.accountId}</p>
                </div>
                {/*<div className={s.item}>*/}
                {/*    <span>Email</span>*/}
                {/*    <p>{user.email}</p>*/}
                {/*</div>*/}
                <Link to={routes.settings()} className={s.settingsLink}>
                    <svg
                        width="16"
                        height="17"
                        viewBox="0 0 16 17"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M9.33325 2.6795C9.33325 2.21216 8.95458 1.8335 8.48725 1.8335H7.51325C7.04525 1.8335 6.66658 2.21216 6.66658 2.6795C6.66658 3.06483 6.40258 3.3955 6.04325 3.53683C5.98658 3.5595 5.92992 3.5835 5.87459 3.6075C5.52059 3.76083 5.09992 3.71416 4.82658 3.4415C4.66795 3.28297 4.45285 3.19392 4.22859 3.19392C4.00432 3.19392 3.78922 3.28297 3.63059 3.4415L2.94125 4.13083C2.78273 4.28947 2.69368 4.50456 2.69368 4.72883C2.69368 4.9531 2.78273 5.16819 2.94125 5.32683C3.21459 5.60016 3.26125 6.02016 3.10659 6.37483C3.08228 6.43065 3.05895 6.48688 3.03659 6.5435C2.89525 6.90283 2.56459 7.16683 2.17925 7.16683C1.71192 7.16683 1.33325 7.5455 1.33325 8.01283V8.9875C1.33325 9.45483 1.71192 9.8335 2.17925 9.8335C2.56459 9.8335 2.89525 10.0975 3.03659 10.4568C3.05925 10.5135 3.08325 10.5702 3.10659 10.6255C3.26059 10.9795 3.21392 11.4002 2.94125 11.6735C2.78273 11.8321 2.69368 12.0472 2.69368 12.2715C2.69368 12.4958 2.78273 12.7109 2.94125 12.8695L3.63059 13.5588C3.78922 13.7174 4.00432 13.8064 4.22859 13.8064C4.45285 13.8064 4.66795 13.7174 4.82658 13.5588C5.09992 13.2855 5.51992 13.2388 5.87459 13.3928C5.92992 13.4175 5.98658 13.4408 6.04325 13.4635C6.40258 13.6048 6.66658 13.9355 6.66658 14.3208C6.66658 14.7882 7.04525 15.1668 7.51258 15.1668H8.48725C8.95458 15.1668 9.33325 14.7882 9.33325 14.3208C9.33325 13.9355 9.59725 13.6048 9.95659 13.4628C10.0133 13.4408 10.0699 13.4175 10.1253 13.3935C10.4793 13.2388 10.8999 13.2862 11.1726 13.5588C11.2511 13.6374 11.3444 13.6998 11.4471 13.7423C11.5498 13.7848 11.6598 13.8067 11.7709 13.8067C11.882 13.8067 11.9921 13.7848 12.0947 13.7423C12.1974 13.6998 12.2907 13.6374 12.3693 13.5588L13.0586 12.8695C13.2171 12.7109 13.3062 12.4958 13.3062 12.2715C13.3062 12.0472 13.2171 11.8321 13.0586 11.6735C12.7853 11.4002 12.7386 10.9802 12.8926 10.6255C12.9173 10.5702 12.9406 10.5135 12.9633 10.4568C13.1046 10.0975 13.4353 9.8335 13.8206 9.8335C14.2879 9.8335 14.6666 9.45483 14.6666 8.9875V8.0135C14.6666 7.54616 14.2879 7.1675 13.8206 7.1675C13.4353 7.1675 13.1046 6.9035 12.9626 6.54416C12.9402 6.48753 12.9169 6.4313 12.8926 6.3755C12.7393 6.0215 12.7859 5.60083 13.0586 5.3275C13.2171 5.16886 13.3062 4.95376 13.3062 4.7295C13.3062 4.50523 13.2171 4.29013 13.0586 4.1315L12.3693 3.44216C12.2106 3.28364 11.9955 3.19459 11.7713 3.19459C11.547 3.19459 11.3319 3.28364 11.1733 3.44216C10.8999 3.7155 10.4799 3.76216 10.1253 3.60816C10.0694 3.58363 10.0132 3.56008 9.95659 3.5375C9.59725 3.3955 9.33325 3.06416 9.33325 2.6795Z"
                            stroke="#80848E"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M10.6666 8.50016C10.6666 9.20741 10.3856 9.88568 9.88554 10.3858C9.38544 10.8859 8.70716 11.1668 7.99992 11.1668C7.29267 11.1668 6.6144 10.8859 6.1143 10.3858C5.6142 9.88568 5.33325 9.20741 5.33325 8.50016C5.33325 7.79292 5.6142 7.11464 6.1143 6.61454C6.6144 6.11445 7.29267 5.8335 7.99992 5.8335C8.70716 5.8335 9.38544 6.11445 9.88554 6.61454C10.3856 7.11464 10.6666 7.79292 10.6666 8.50016Z"
                            stroke="#80848E"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    {t('common.settings')}
                </Link>
                <Button
                    variant="danger"
                    className={s.logoutBtn}
                    onClick={() => keycloak.logout()}
                >
                    {t('common.logout')}
                </Button>
            </div>
        </div>
    )
}

interface Props {
    className?: string
}
