import React, { useLayoutEffect, useRef, useState } from 'react'
import classNames from 'classnames'
import s from './index.module.scss'
import { svgIcons } from '../../lib/svgIcons'
import { useCopyText } from '../../lib/copy-text'

const InputCopy: React.FC<Props> = ({ value, label, className }) => {
    const { copyText } = useCopyText()
    const [isTextLong, setIsTextLong] = useState(false)

    const valueRef = useRef<HTMLDivElement>(null)
    const wrapperRef = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        if (
            (valueRef.current?.offsetWidth ?? 0) >
            (wrapperRef.current?.offsetWidth ?? 0)
        ) {
            setIsTextLong(true)
        }
    }, [valueRef.current, wrapperRef.current])

    return (
        <div className={classNames(s.wrapper, className)}>
            {label && <p className={s.label}>{label}</p>}
            <div className={s.input}>
                <div
                    ref={wrapperRef}
                    className={classNames(s.value, {
                        [s.showReplacer]: isTextLong,
                    })}
                >
                    <span ref={valueRef}>{value}</span>
                </div>
                <button type="button" onClick={() => copyText(value)}>
                    {svgIcons.copy}
                </button>
            </div>
        </div>
    )
}

export default React.memo(InputCopy)

interface Props {
    value: string
    label?: string
    className?: string
}
