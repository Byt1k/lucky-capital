import Breadcrumbs from '@/shared/ui/breadcrumbs'
import { useTranslation } from '@/shared/lib/translations'
import { MainScreen } from './ui/main-screen'
import { AboutCompany } from './ui/about-company'
import { Faq } from './ui/faq'

export const AboutProjectPage = () => {
    const { t } = useTranslation()

    return (
        <>
            <Breadcrumbs
                items={[<span>{t('navigation.about-project')}</span>]}
            />
            <MainScreen />
            <AboutCompany />
            <Faq />
        </>
    )
}

export default AboutProjectPage
