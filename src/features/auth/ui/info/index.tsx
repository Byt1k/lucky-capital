import React from 'react'
import s from './index.module.scss'
import Button from '@/shared/ui/button'
import { useTranslation } from '@/shared/lib/translations'

export const Info = React.memo<Props>(({ title, content }) => {
    const { t } = useTranslation()

    return (
        <div className={s.wrapper}>
            <h2>{title}</h2>
            <p className={s.description}>{content}</p>
            <Button className="w-full">{t('common.reload-page')}</Button>
        </div>
    )
})

interface Props {
    title: string
    content: string
}
