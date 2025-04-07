import s from './index.module.scss'
import { useTranslation } from '@/shared/lib/translations'
import Button from '@/shared/ui/button'
import { Link } from 'react-router-dom'
import { routes } from '@/kernel/routes'

export const MainScreen = () => {
    const { t } = useTranslation()

    return (
        <section className={s.main}>
            <h1>{t('common.welcome')} Lucky Capital</h1>
            <p>{t('common.about-text')}</p>
            <Link to={routes.user.topUpBalance()}>
                <Button className={s.btn} asChild>
                    {t('balances.top-up-balance')}
                </Button>
            </Link>

            <div className={s.extra}>
                <div className={s.avatars}>
                    <img src="/avatars/avatar1.jpg" alt="avatar1" />
                    <img src="/avatars/avatar2.jpg" alt="avatar2" />
                    <img src="/avatars/avatar3.jpg" alt="avatar3" />
                    <img src="/avatars/avatar4.jpg" alt="avatar4" />
                </div>
                <div className={s.note}>
                    <h4>2,3 {t('common.thousands')} +</h4>
                    <p>{t('common.already-use')}</p>
                </div>
            </div>
            <div className={s.images}>
                <img
                    src="/about-project/main-img-middle.png"
                    alt="img-middle"
                    className={s.middle}
                />
                <img
                    src="/about-project/main-img-left.svg"
                    alt="img-left"
                    className={s.left}
                />
                <img
                    src="/about-project/main-img-right.svg"
                    alt="img-right"
                    className={s.right}
                />
            </div>
        </section>
    )
}
