import React from 'react'
import Popup from '@/shared/ui/popup'
import { useTranslation } from '@/shared/lib/translations'

export const FooterPopup: React.FC<Props> = ({ active, setActive }) => {
    const { t } = useTranslation()

    const items: Array<{ icon: string; url: string }> = [
        {
            icon: '/share/whatsapp.png',
            url: `#`,
        },
        {
            icon: '/share/telegram.png',
            url: `#`,
        },
    ]

    return (
        <Popup
            active={active}
            setActive={setActive}
            title={t('common.any-questions')}
            content={t('common.contact-us')}
            actions={
                <div className="flex gap-3">
                    {items.map(item => (
                        <a
                            key={item.icon}
                            href={item.url}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <img src={item.icon} alt="icon" />
                        </a>
                    ))}
                </div>
            }
        />
    )
}

interface Props {
    active: boolean
    setActive: (v: boolean) => void
}