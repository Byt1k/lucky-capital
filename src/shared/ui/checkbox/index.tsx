import React from 'react'
import s from './index.module.scss'

const Checkbox: React.FC<Props> = ({ checked, onChange, children }) => {
    return (
        <label className={s.checkbox}>
            <label className={s.icon}>
                <input
                    type="checkbox"
                    checked={checked}
                    onChange={e => onChange(e.target.checked)}
                />
                <svg
                    width="6"
                    height="5"
                    viewBox="0 0 6 5"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M1 2.49984L2.5 3.83317L5 1.1665"
                        stroke="white"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </label>
            {children}
        </label>
    )
}

export default Checkbox

interface Props {
    checked: boolean
    onChange: (value: boolean) => void
    children: React.ReactNode
}
