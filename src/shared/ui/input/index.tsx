import React, { HTMLInputTypeAttribute, HTMLProps, useState } from 'react'
import classNames from 'classnames'
import s from './index.module.scss'
import { svgIcons } from '../../lib/svgIcons'
import { useTranslation } from '../../lib/translations'

const Input: React.FC<Props> = ({
    label,
    isPassword,
    isError,
    errorMessage,
    className,
    value,
    onChange,
    type,
    locked,
    maxValue,
    availableValue,
    allowClear,
    ...rest
}) => {
    const { t } = useTranslation()
    const [showPassword, setShowPassword] = useState(false)

    return (
        <div
            className={classNames(
                s.wrapper,
                { [s.error]: isError },
                { [s.locked]: locked },
                className,
            )}
        >
            {label && <label>{label}</label>}
            <div className="relative w-full">
                <input
                    type={!showPassword && isPassword ? 'password' : type}
                    value={value}
                    onChange={e => onChange?.(e.target.value)}
                    {...rest}
                />
                {isPassword && !locked && (
                    <button
                        className={s.icon}
                        onClick={() => setShowPassword(prev => !prev)}
                        type="button"
                    >
                        {showPassword
                            ? svgIcons.password.visible
                            : svgIcons.password.hidden}
                    </button>
                )}

                {locked && <i className={s.icon}>{svgIcons.locked}</i>}

                {allowClear && !!value && (
                    <i
                        className={classNames(s.icon, 'cursor-pointer')}
                        onClick={() => onChange?.('')}
                    >
                        {svgIcons.close}
                    </i>
                )}

                {maxValue !== undefined && (
                    <button
                        type="button"
                        className={classNames(s.icon, s.maxValueBtn)}
                        onClick={() => onChange?.(typeof maxValue === 'number' ? maxValue.toMoney().toString() : maxValue)}
                    >
                        {t('common.max')}
                    </button>
                )}
            </div>
            {availableValue && (
                <p className={s.availableValue}>{availableValue}</p>
            )}
            {errorMessage && <p className={s.errorMessage}>{errorMessage}</p>}
        </div>
    )
}

export default React.memo(Input)

interface Props
    extends Omit<Omit<HTMLProps<HTMLInputElement>, 'type'>, 'onChange'> {
    type?: HTMLInputTypeAttribute
    label?: string
    isPassword?: boolean
    isError?: boolean
    errorMessage?: string | null
    onChange?: (value: string) => void
    locked?: boolean
    maxValue?: string | number
    availableValue?: React.ReactNode
    allowClear?: boolean
}
