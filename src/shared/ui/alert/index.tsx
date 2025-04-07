import React, { useState } from 'react'
import s from './index.module.scss'
import classNames from 'classnames'
import { svgIcons } from '../../lib/svgIcons'

const Alert: React.FC<Props> = ({
    variant = 'info',
    className,
    content,
    closable,
}) => {
    const [isClose, setIsClose] = useState(false)

    if (isClose) {
        return null
    }

    return (
        <div className={classNames(s.alert, s[variant], className)}>
            <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M8 6V9.33333"
                    stroke="#DB9F1E"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M8 11.6665V11.9998"
                    stroke="#DB9F1E"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M1.48835 12.6772L6.90035 2.03451C7.37568 1.09917 8.62701 1.09917 9.10168 2.03451L14.513 12.6772C14.967 13.5732 14.363 14.6665 13.411 14.6665H2.58901C1.63768 14.6665 1.03235 13.5732 1.48835 12.6772Z"
                    stroke="#DB9F1E"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>

            {content}

            {closable && (
                <button
                    type="button"
                    className={s.close}
                    onClick={() => setIsClose(true)}
                >
                    {svgIcons.close}
                </button>
            )}
        </div>
    )
}

export default Alert

interface Props {
    variant?: 'info' | 'warning' // | 'danger' | 'success'
    className?: string
    closable?: boolean
    content: React.ReactNode
}
