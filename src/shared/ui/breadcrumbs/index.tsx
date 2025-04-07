import React from 'react'
import s from './index.module.scss'
import classNames from 'classnames'

const Breadcrumbs: React.FC<Props> = ({ items, className }) => {
    return (
        <nav className={classNames(s.breadcrumbs, className)}>
            {items.map((item, index) => (
                <React.Fragment key={index}>{item}</React.Fragment>
            ))}
        </nav>
    )
}

export default Breadcrumbs

interface Props {
    items: React.ReactNode[]
    className?: string
}
