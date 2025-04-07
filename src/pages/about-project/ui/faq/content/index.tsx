import { useLocalization } from '@/shared/lib/localization'
import React, { useMemo } from 'react'
import { AccordionItem } from '@/shared/ui/accordion'
import { useTranslation } from '@/shared/lib/translations'
import { FinanceTermsContentRu } from './finance-terms/ru'
import { FinanceTermsContentEn } from './finance-terms/en'
import { FinanceTermsContentEs } from './finance-terms/es'
import { FinanceTermsContentUk } from './finance-terms/uk'
import { FinanceTermsContentHi } from './finance-terms/hi'
import { PartnerEcosystemSimpleContentRu } from './partner-ecosystem-simple/ru'
import { PartnerEcosystemSimpleContentEn } from './partner-ecosystem-simple/en'
import { PartnerEcosystemSimpleContentEs } from './partner-ecosystem-simple/es'
import { PartnerEcosystemSimpleContentHi } from './partner-ecosystem-simple/hi'
import { PartnerEcosystemSimpleContentUk } from './partner-ecosystem-simple/uk'
import { PartnerEcosystemDetailedContentRu } from './partner-ecosystem-detailed/ru'
import { PartnerEcosystemDetailedContentEn } from './partner-ecosystem-detailed/en'
import { PartnerEcosystemDetailedContentEs } from './partner-ecosystem-detailed/es'
import { PartnerEcosystemDetailedContentHi } from './partner-ecosystem-detailed/hi'
import { PartnerEcosystemDetailedContentUk } from './partner-ecosystem-detailed/uk'
import { RiskNotificationContentRu } from './risk-notification/ru'
import { RiskNotificationContentEn } from './risk-notification/en'
import { RiskNotificationContentEs } from './risk-notification/es'
import { RiskNotificationContentHi } from './risk-notification/hi'
import { RiskNotificationContentUk } from './risk-notification/uk'
import { OfferAgreementContent } from './offer-agreement'
import { ReferralAgreementContent } from './referral-agreement'

interface Content {
    financeTerms: React.ReactNode
    partnerEcosystemSimple: React.ReactNode
    partnerEcosystemDetailed: React.ReactNode
    riskNotification: React.ReactNode
    // offerAgreement: React.ReactNode
    // referralAgreement: React.ReactNode
}

export const useFAQ = () => {
    const { t } = useTranslation()
    const { systemLocale } = useLocalization()

    const content: Content = useMemo(() => {
        switch (systemLocale) {
            case 'ru-RU':
                return {
                    financeTerms: <FinanceTermsContentRu />,
                    partnerEcosystemSimple: <PartnerEcosystemSimpleContentRu />,
                    partnerEcosystemDetailed: (
                        <PartnerEcosystemDetailedContentRu />
                    ),
                    riskNotification: <RiskNotificationContentRu />,
                }
            case 'en-US':
                return {
                    financeTerms: <FinanceTermsContentEn />,
                    partnerEcosystemSimple: <PartnerEcosystemSimpleContentEn />,
                    partnerEcosystemDetailed: (
                        <PartnerEcosystemDetailedContentEn />
                    ),
                    riskNotification: <RiskNotificationContentEn />,
                }
            case 'es-ES':
                return {
                    financeTerms: <FinanceTermsContentEs />,
                    partnerEcosystemSimple: <PartnerEcosystemSimpleContentEs />,
                    partnerEcosystemDetailed: (
                        <PartnerEcosystemDetailedContentEs />
                    ),
                    riskNotification: <RiskNotificationContentEs />,
                }
            case 'hi-IN':
                return {
                    financeTerms: <FinanceTermsContentHi />,
                    partnerEcosystemSimple: <PartnerEcosystemSimpleContentHi />,
                    partnerEcosystemDetailed: (
                        <PartnerEcosystemDetailedContentHi />
                    ),
                    riskNotification: <RiskNotificationContentHi />,
                }
            case 'uk-UA':
                return {
                    financeTerms: <FinanceTermsContentUk />,
                    partnerEcosystemSimple: <PartnerEcosystemSimpleContentUk />,
                    partnerEcosystemDetailed: (
                        <PartnerEcosystemDetailedContentUk />
                    ),
                    riskNotification: <RiskNotificationContentUk />,
                }
        }
    }, [systemLocale])

    const items = useMemo(
        (): AccordionItem[] => [
            {
                title: t('faq.finance-terms'),
                content: content.financeTerms,
            },
            {
                title: t('faq.partner-ecosystem-simple'),
                content: content.partnerEcosystemSimple,
            },
            {
                title: t('faq.partner-ecosystem-detailed'),
                content: content.partnerEcosystemDetailed,
            },
            {
                title: t('faq.risk-notification'),
                content: content.riskNotification,
            },
            {
                title: t('faq.offer-agreement'),
                content: <OfferAgreementContent />,
            },
            {
                title: t('faq.referral-agreement'),
                content: <ReferralAgreementContent />,
            },
        ],
        [t, content],
    )

    return { items }
}
