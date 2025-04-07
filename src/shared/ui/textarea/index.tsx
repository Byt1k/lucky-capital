import React, { HTMLProps } from 'react'
import classNames from 'classnames'
import s from './index.module.scss'
import { svgIcons } from '../../lib/svgIcons'
import { useTranslation } from '../../lib/translations'

const Textarea: React.FC<Props> = ({
    label,
    isError,
    errorMessage,
    className,
    onChange,
    type,
    locked,
    maxLength,
    ...rest
}) => {
    const { t } = useTranslation()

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
                <textarea
                    onChange={e => onChange?.(e.target.value)}
                    maxLength={maxLength}
                    {...rest}
                />
                {locked && <i className={s.icon}>{svgIcons.locked}</i>}
                {maxLength && (
                    <span className={s.limit}>
                        {`${(rest.value as string)?.length}/${maxLength}`}
                    </span>
                )}
            </div>
            {errorMessage && <p className={s.errorMessage}>{errorMessage}</p>}
        </div>
    )
}

export default React.memo(Textarea)

interface Props extends Omit<HTMLProps<HTMLTextAreaElement>, 'onChange'> {
    label?: string
    isError?: boolean
    errorMessage?: string
    onChange?: (value: string) => void
    locked?: boolean
}
