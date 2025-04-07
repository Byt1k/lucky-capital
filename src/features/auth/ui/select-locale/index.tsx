import React from 'react'
import s from './index.module.scss'
import classNames from 'classnames'
import { useLocalization } from '@/shared/lib/localization'

export const SelectLocale: React.FC<{ className?: string }> = ({
    className,
}) => {
    const { systemLocale, changeSystemLocale, localesEntries, localesList } =
        useLocalization()

    return (
        <div className={classNames(s.wrapper, className)}>
            {localesEntries.map(([locale, localeInfo]) => (
                <button
                    key={locale}
                    className={classNames(s.btn, {
                        [s.active]: locale === systemLocale,
                    })}
                    onClick={() => changeSystemLocale(locale)}
                >
                    <img src={localeInfo.icon} alt={locale} />
                </button>
            ))}
        </div>
    )
}
