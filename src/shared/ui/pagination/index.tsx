import React, { SetStateAction } from 'react'
import classNames from 'classnames'
import s from './index.module.scss'
import { svgIcons } from '../../lib/svgIcons'
import { useClickOutside } from '../../lib/click-outside'
import { useTranslation } from '../../lib/translations'
import { PageSize, pageSizesList } from '../../lib/pagination-request'

interface PaginationProps {
    current: number
    onChange: React.Dispatch<React.SetStateAction<number>>
    total: number
    pageSize: number
    className?: string
}

const Pagination: React.FC<PaginationProps> = ({
    className,
    current,
    onChange,
    pageSize,
    total,
}) => {
    const pagesCount = Math.ceil(total / pageSize)

    const getPages = () => {
        const pages: Array<string | number> = []
        pages.push(1)

        if (pagesCount <= 5) {
            for (let i = 2; i < pagesCount; i++) {
                pages.push(i)
            }
        } else {
            if (current > 3) {
                pages.push('...')
            }
            if (current > 2) {
                pages.push(current - 1)
            }
            if (current !== 1 && current !== pagesCount) {
                pages.push(current)
            }
            if (current < pagesCount - 1) {
                pages.push(current + 1)
            }
            if (current < pagesCount - 2) {
                pages.push('...')
            }
        }

        if (pagesCount > 1) {
            pages.push(pagesCount)
        }
        return pages
    }

    const pages = getPages()

    return (
        <div className={classNames(s.wrapper, className)}>
            <button
                className={classNames(s.btn, s.step)}
                onClick={() => onChange(prev => --prev)}
                disabled={current === 1}
            >
                {svgIcons.dropdownArrow}
            </button>

            {pages.map((page, index) => (
                <button
                    key={index}
                    className={classNames(s.btn, {
                        [s.active]: page === current,
                    })}
                    onClick={() => {
                        if (typeof page === 'number') {
                            onChange(page)
                        }
                    }}
                    disabled={page === '...'}
                >
                    {page}
                </button>
            ))}

            <button
                className={classNames(s.btn, s.step)}
                onClick={() => onChange(prev => ++prev)}
                disabled={current === pagesCount || !pagesCount}
            >
                {svgIcons.dropdownArrow}
            </button>
        </div>
    )
}

export default React.memo(Pagination)

interface RowsCountSelectProps {
    value: PageSize
    onChange: React.Dispatch<SetStateAction<PageSize>>
}

export const RowsCountSelect: React.FC<RowsCountSelectProps> = React.memo(
    ({ value, onChange }) => {
        const { t } = useTranslation()
        const { ref, active, setActive } = useClickOutside()

        return (
            <div className={s.rowsCountSelectWrapper}>
                <label>{t('common.rows-count')}:</label>
                <div className={classNames(s.select, { [s.active]: active })}>
                    <div
                        className={s.value}
                        onClick={() => setActive(prev => !prev)}
                        ref={ref}
                    >
                        {value}
                        <button type="button">{svgIcons.dropdownArrow}</button>
                    </div>
                    <div className={s.dropdown}>
                        {pageSizesList.map(item => (
                            <div
                                className={classNames(s.item, {
                                    [s.selected]: item === value,
                                })}
                                onClick={() => onChange(item)}
                                key={item}
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )
    },
)
