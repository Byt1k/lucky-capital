import { useTranslation } from '@/shared/lib/translations'
import Accordion from '@/shared/ui/accordion'
import ModuleLayout from '@/shared/ui/module-layout'
import s from './index.module.scss'
import { useFAQ } from './content'

export const Faq = () => {
    const { t } = useTranslation()
    const { items } = useFAQ()

    return (
        <section className={s.section}>
            <h1>{t('faq.title')}</h1>
            <ModuleLayout>
                <Accordion items={items} />
            </ModuleLayout>
        </section>
    )
}
