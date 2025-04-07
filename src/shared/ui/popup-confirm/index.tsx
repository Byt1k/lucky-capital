import React, { useState, useTransition } from 'react'
import Popup from '../popup'
import s from './index.module.scss'
import Button from '../button'
import { useTranslation } from '../../lib/translations'

const PopupConfirm: React.FC<Props> = ({
    children,
    title,
    description,
    okText,
    cancelText,
    onCancel,
    onOk,
}) => {
    const { t } = useTranslation()
    const [active, setActive] = useState(false)

    // Обработчик клика на children
    const childrenWithClickHandler = React.cloneElement(children, {
        onClick: (e: React.MouseEvent) => {
            children.props.onClick?.(e)
            setActive(true)
        },
    })

    const [isPending, startTransition] = useTransition()

    const confirm = () => {
        startTransition(async () => {
            onOk()
            setActive(false)
        })
    }

    return (
        <>
            {childrenWithClickHandler}
            <Popup
                active={active}
                setActive={setActive}
                title={title}
                content={description}
                actions={
                    <div className={s.actions}>
                        <Button onClick={confirm} disabled={isPending}>
                            {okText ?? t('common.yes')}
                        </Button>
                        <Button
                            variant="secondary"
                            onClick={() => {
                                onCancel?.()
                                setActive(false)
                            }}
                        >
                            {cancelText ?? t('common.cancel')}
                        </Button>
                    </div>
                }
            />
        </>
    )
}

export default React.memo(PopupConfirm)

interface Props {
    children: React.ReactElement<{ onClick?: React.MouseEventHandler }>
    title: string
    description: string
    onOk: (() => void) | (() => Promise<void>)
    onCancel?: () => void
    okText?: string
    cancelText?: string
}