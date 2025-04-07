import s from './index.module.scss'
import { useTranslation } from '@/shared/lib/translations'
import Button from '@/shared/ui/button'
import { useKeycloak } from '@react-keycloak/web'
import { useLocalization } from '@/shared/lib/localization'

export const AccountExists = () => {
    const { t } = useTranslation()
    const { shortLocale: locale } = useLocalization()
    const { keycloak } = useKeycloak()

    return (
        <div className={s.signIn}>
            <p>{t('auth.account-exists')}</p>
            <Button
                variant="outlined"
                onClick={() => keycloak.login({ locale })}
            >
                {t('auth.to-login')}
            </Button>
        </div>
    )
}
