import { AuthLayout } from '@/features/auth'
import { useTranslation } from '../../lib/translations'
import Button from '../button'
import s from './index.module.scss'

const ErrorBoundaryFallback = () => {
    const { t } = useTranslation()

    return (
        <AuthLayout>
            <div className={s.wrapper}>
                <h2>{t('errors.something-went-wrong')}</h2>
                <p>{t('errors.client-something-went-wrong')}</p>
                <Button onClick={() => window.location.reload()}>
                    {t('common.reload-page')}
                </Button>
            </div>
        </AuthLayout>
    )
}

export default ErrorBoundaryFallback
