import React, { useEffect } from 'react'
import classNames from 'classnames'
import s from './index.module.scss'
import { svgIcons } from '../../lib/svgIcons'

const Popup: React.FC<Props> = ({
    active,
    setActive,
    title,
    content,
    actions,
    onClose,
}) => {
    useEffect(() => {
        active
            ? document.body.classList.add('overflow-y-hidden')
            : document.body.classList.remove('overflow-y-hidden')

        return () => document.body.classList.remove('overflow-y-hidden')
    }, [active])

    const close = () => {
        setActive?.(false)
        onClose?.()
    }

    return (
        <div
            className={classNames(s.overflow, active && s.active)}
            onMouseDown={close}
        >
            <div className={s.popup} onMouseDown={e => e.stopPropagation()}>
                {setActive && (
                    <button onClick={close} className={s.close}>
                        {svgIcons.close}
                    </button>
                )}

                <div className={s.logo}>
                    <img src="/logo.png" alt="LC" />
                    Lucky <br />
                    Capital
                </div>

                <h3>{title}</h3>

                {content && <div className={s.content}>{content}</div>}

                {actions}
            </div>
        </div>
    )
}

export default React.memo(Popup)

interface Props {
    active: boolean
    setActive?: (value: boolean) => void
    title: React.ReactNode
    content?: React.ReactNode
    actions?: React.ReactNode
    onClose?: () => void
}
