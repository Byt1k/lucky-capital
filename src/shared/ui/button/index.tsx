import React, { HTMLProps } from 'react'
import classNames from 'classnames'
import s from './index.module.scss'

const Button: React.FC<Props> = ({
    asChild,
    className,
    variant = 'primary',
    type = 'button',
    children,
    ...rest
}) => {
    const classes = classNames(s.btn, s[variant], className)

    if (asChild) {
        return <div className={classes}>{children}</div>
    }

    return (
        <button type={type} className={classes} {...rest}>
            {children}
        </button>
    )
}

export default Button

interface Props extends Omit<HTMLProps<HTMLButtonElement>, 'type'> {
    variant?: 'primary' | 'secondary' | 'danger' | 'outlined' | 'action'
    type?: 'button' | 'submit' | 'reset'
    children: React.ReactNode
    asChild?: boolean
}
