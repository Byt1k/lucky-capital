import React, { SetStateAction } from 'react'
import classNames from 'classnames'
import s from './index.module.scss'
import { svgIcons } from '../../lib/svgIcons'
import { useTranslation } from '../../lib/translations'
import { useClickOutside } from '../../lib/click-outside'

const MultiplySelect: React.FC<Props> = ({
    label,
    isError,
    errorMessage,
    selected,
    onChange,
    className,
    options,
    disabled,
    locked,
    placeholder,
    allowClear,
}) => {
    const { t } = useTranslation()
    const { ref, active, setActive } = useClickOutside()

    const handleOnChange = (option: SelectOptionType) => {
        if (selected.some(({ value }) => value === option.value)) {
            onChange(prev => prev.filter(({ value }) => value !== option.value))
        } else {
            onChange(prev => [...prev, option])
        }
    }

    return (
        <div className={classNames(s.wrapper, className)}>
            {label && <label>{label}</label>}

            <div
                className={classNames(
                    s.select,
                    { [s.opened]: active },
                    { [s.disabled]: disabled },
                    { [s.error]: isError },
                    { [s.locked]: locked },
                )}
                ref={ref}
            >
                <div
                    className={s.value}
                    onClick={() => setActive(prev => !prev)}
                >
                    {!selected.length ? (
                        <span className={s.placeholder}>
                            {placeholder ?? t('common.not-selected')}
                        </span>
                    ) : (
                        <p>{selected.map(({ label }) => label).join(', ')}</p>
                    )}

                    {locked ? (
                        <i className={s.icon}>{svgIcons.locked}</i>
                    ) : allowClear && !!selected.length ? (
                        <button
                            type="button"
                            className={s.icon}
                            onClick={() => onChange([])}
                        >
                            {svgIcons.close}
                        </button>
                    ) : (
                        <i className={classNames(s.icon, s.dropdownIcon)}>
                            {svgIcons.dropdownArrow}
                        </i>
                    )}
                </div>

                <div className={s.dropdown}>
                    {options.map(item => (
                        <div
                            key={item.value}
                            className={classNames(s.item, {
                                [s.selected]: selected.some(
                                    ({ value }) => value === item.value,
                                ),
                            })}
                            onClick={() => handleOnChange(item)}
                        >
                            {item.label}
                            {selected.some(
                                ({ value }) => value === item.value,
                            ) && <i className={s.icon}>{svgIcons.check}</i>}
                        </div>
                    ))}
                </div>
            </div>

            {errorMessage && <p className={s.errorMessage}>{errorMessage}</p>}
        </div>
    )
}

export default React.memo(MultiplySelect)

interface Props {
    label?: string
    isError?: boolean
    errorMessage?: string
    selected: SelectOptionType[]
    onChange: React.Dispatch<SetStateAction<SelectOptionType[]>>
    locked?: boolean
    className?: string
    options: SelectOptionType[]
    disabled?: boolean
    placeholder?: string
    allowClear?: boolean
}

export interface SelectOptionType {
    value: string
    label: React.ReactNode
}
