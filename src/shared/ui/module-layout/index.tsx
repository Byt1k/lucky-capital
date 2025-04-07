import React, { FormEventHandler } from 'react'
import s from './index.module.scss'
import classNames from 'classnames'

const ModuleLayout: React.FC<Props> = ({
    className,
    children,
    asForm,
    onSubmit,
}) => {
    if (asForm) {
        return (
            <form
                className={classNames(s.module, className)}
                onSubmit={onSubmit}
            >
                {children}
            </form>
        )
    }

    return <div className={classNames(s.module, className)}>{children}</div>
}

export default ModuleLayout

interface Props {
    children: React.ReactNode
    className?: string
    asForm?: boolean
    onSubmit?: FormEventHandler<HTMLFormElement>
}
