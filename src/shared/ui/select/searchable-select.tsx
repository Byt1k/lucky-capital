import React, { useEffect, useState } from 'react'
import classNames from 'classnames'
import s from './index.module.scss'
import { svgIcons } from '../../lib/svgIcons'
import { useTranslation } from '../../lib/translations'
import { useClickOutside } from '../../lib/click-outside'
import { SelectOptionType } from './select'

const SearchableSelect: React.FC<Props> = ({
    label,
    isError,
    errorMessage,
    value: defaultValue,
    onChange,
    className,
    options,
    name,
    disabled,
    locked,
    placeholder,
    allowClear,
}) => {
    const { t } = useTranslation()
    const { ref, active, setActive } = useClickOutside()

    const [value, setValue] = useState(defaultValue)
    const [searchInput, setSearchInput] = useState('')
    const [filteredOptions, setFilteredOptions] = useState(options)

    useEffect(() => {
        setValue(defaultValue ?? '')
    }, [defaultValue])

    useEffect(() => {
        if (active) {
            setSearchInput('')
            setFilteredOptions(options)
        }
    }, [active, options])

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value.toLowerCase()
        setSearchInput(query)
        
        const filtered = options.filter(option => 
            String(option.label).toLowerCase().includes(query)
        )
        setFilteredOptions(filtered)
    }

    const handleOnChange = (value: string | undefined) => {
        setValue(value)
        onChange?.(value)
        setActive(false)
    }

    return (
        <div className={classNames(s.wrapper, className)}>
            <input type="hidden" name={name} value={value ?? undefined} />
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
                    {!value ? (
                        <span className={s.placeholder}>
                            {placeholder ?? t('common.not-selected')}
                        </span>
                    ) : (
                        options?.find(item => item.value === value)?.label
                    )}

                    {locked ? (
                        <i className={s.icon}>{svgIcons.locked}</i>
                    ) : allowClear && !!value ? (
                        <button
                            type="button"
                            className={s.icon}
                            onClick={() => handleOnChange(undefined)}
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
                    <div className={s.searchInputContainer}>
                        <input
                            className={s.searchInput}
                            value={searchInput}
                            onChange={handleSearch}
                            placeholder={t('common.search')}
                            onClick={e => e.stopPropagation()}
                            autoFocus
                        />
                    </div>
                    <div className={s.optionsList}>
                        {filteredOptions.map(item => (
                            <div
                                key={item.value}
                                className={classNames(s.item, {
                                    [s.selected]: item.value === value,
                                })}
                                onClick={() => handleOnChange(item.value)}
                            >
                                {item.label}
                                {item.value === value && (
                                    <i className={s.icon}>{svgIcons.check}</i>
                                )}
                            </div>
                        ))}
                        {filteredOptions.length === 0 && (
                            <div className={s.noResults}>
                                {t('common.no-results')}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {errorMessage && <p className={s.errorMessage}>{errorMessage}</p>}
        </div>
    )
}

export default React.memo(SearchableSelect)

interface Props {
    label?: string
    isError?: boolean
    errorMessage?: string
    value?: string | null
    onChange?: (value: string | undefined) => void
    locked?: boolean
    className?: string
    options: SelectOptionType[]
    name?: string
    disabled?: boolean
    placeholder?: string
    allowClear?: boolean
}