import React from 'react'
import s from './index.module.scss'

const Badge: React.FC<Props> = ({ children, value }) => {
    return (
        <div className={s.badge}>
            {children}
            {!!value && <span className={s.count}>{value}</span>}
        </div>
    )
}

export default Badge

interface Props {
    children: React.ReactNode
    value: number
}