import React from 'react'
import s from './index.module.scss'
import classNames from 'classnames'

const Progressbar: React.FC<Props> = ({ total, value, className }) => {
    return (
        <div className={classNames(s.progressbar, className)}>
            <div
                style={{ width: `${(value / total) * 100}%` }}
            >{`${value}/${total}`}</div>
        </div>
    )
}

export default Progressbar

interface Props {
    value: number
    total: number
    className?: string
}
