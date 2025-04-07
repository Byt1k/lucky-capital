import React, { useState } from 'react'
import s from '../index.module.scss'
import { EmailForm } from './email-form'
import { EmailConfirm } from './email-confirm'

export const SignUpStep4 = React.memo(() => {
    const [isConfirm, setIsConfirm] = useState(false)

    return (
        <div className={s.wrapper} key={JSON.stringify(isConfirm)}>
            {!isConfirm ? (
                <EmailForm confirm={() => setIsConfirm(true)} />
            ) : (
                <EmailConfirm backToForm={() => setIsConfirm(false)} />
            )}
        </div>
    )
})
