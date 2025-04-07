import React from 'react'
import s from './index.module.scss'
import { useTranslation } from '@/shared/lib/translations'
import Button from '@/shared/ui/button'
import classNames from 'classnames'
import Input from '@/shared/ui/input'
import ModuleLayout from '@/shared/ui/module-layout'

export const ResetEmail: React.FC<Props> = ({ className }) => {
    const { t } = useTranslation()

    return (
        <ModuleLayout className={classNames(s.wrapper, className)} asForm>
            <h3>{`${t('user.reset-email')} (${t('common.in-dev')})`}</h3>
            <p className={s.description}>{t('user.reset-email-text')}</p>

            <Input
                label={t('user.new-email')}
                placeholder="example@ex.com"
                locked
            />
            <Input
                label={t('user.input-current-password')}
                defaultValue="example"
                locked
                isPassword
            />

            <div className={s.actions}>
                <Button disabled>{t('common.soon')}</Button>
            </div>
        </ModuleLayout>
    )
}

interface Props {
    className?: string
}
