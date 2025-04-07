import React from 'react'
import s from './index.module.scss'
import classNames from 'classnames'
import { useTranslation } from '../../lib/translations'

const Steps: React.FC<Props> = ({ current, items, className }) => {
    const { t } = useTranslation()

    return (
        <div className={classNames(s.wrapper, className)}>
            <nav className={s.navigation}>
                {items.map((_, i) => (
                    <div
                        key={i}
                        className={classNames(
                            s.item,
                            { [s.done]: i < current },
                            { [s.current]: i + 1 === current },
                        )}
                    >
                        <span>
                            {t('common.step')} {i + 1}
                        </span>
                    </div>
                ))}
            </nav>
            {items[current - 1]}
        </div>
    )
}

export default Steps

interface Props {
    current: number
    items: React.ReactNode[]
    className?: string
}
