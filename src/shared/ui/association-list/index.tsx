import React from 'react'
import classNames from 'classnames'
import s from './index.module.scss'
import {
    TranslationKeys,
    useTranslation,
    ValidKeyPairs,
} from '../../lib/translations'

const AssociationList = <T extends TranslationKeys, L extends TranslationKeys>({
    items,
    longItems,
    className,
}: Props<T, L>) => {
    const { t } = useTranslation()

    return (
        <div className={classNames(s.wrapper, className)}>
            {Object.keys(items).map((key, index) => {
                if (items[key as ValidKeyPairs<T>] !== undefined) {
                    return (
                        <div className={s.item} key={index}>
                            <span>{t(key as ValidKeyPairs<T>)}</span>
                            <div />
                            <p>{items[key as ValidKeyPairs<T>]}</p>
                        </div>
                    )
                }

                return null
            })}
            {Object.keys(longItems ?? {}).map((key, index) => {
                if (longItems?.[key as ValidKeyPairs<L>] !== undefined) {
                    return (
                        <div className={s.longItem} key={index}>
                            <span>{t(key as ValidKeyPairs<L>)}</span>
                            <div />
                            <p>{longItems?.[key as ValidKeyPairs<L>]}</p>
                        </div>
                    )
                }

                return null
            })}
        </div>
    )
}

export default AssociationList

export type AssociationListType<T extends TranslationKeys> = Partial<
    Record<ValidKeyPairs<T>, React.ReactNode>
>

interface Props<T extends TranslationKeys, L extends TranslationKeys> {
    items: AssociationListType<T>
    longItems?: AssociationListType<L>
    className?: string
}
