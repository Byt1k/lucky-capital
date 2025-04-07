import { useTranslation } from '@/shared/lib/translations'
import { useLocalization } from '@/shared/lib/localization'
import Button from '@/shared/ui/button'

export const OfferAgreementContent = () => {
    const { t } = useTranslation()
    const { shortLocale: locale } = useLocalization()

    const url = import.meta.env.VITE_STATIC_DATA_URL

    return (
        <a
            href={`${url}/docs/offerta_${locale}.pdf`}
            target="_blank"
            rel="noreferrer"
        >
            <Button asChild className="max-w-max">
                {t('common.download-doc')}
            </Button>
        </a>
    )
}
