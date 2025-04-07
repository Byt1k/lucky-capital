import React from 'react'
import s from './index.module.scss'
import classNames from 'classnames'

const Tag: React.FC<TagProps> = ({
    variant = 'info',
    className,
    children,
    onClick,
}) => {
    return (
        <div
            className={classNames(s.tag, s[variant], className)}
            onClick={onClick}
        >
            {children}
        </div>
    )
}

export default React.memo(Tag)

export interface TagProps {
    variant?: 'info' | 'progress' | 'success' | 'danger' | 'dark'
    className?: string
    children: React.ReactNode
    onClick?: () => void
}
