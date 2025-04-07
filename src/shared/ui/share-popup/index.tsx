import React from 'react'
import Popup from '../popup'
import InputCopy from '../input-copy'

const SharePopup: React.FC<Props> = ({
    active,
    setActive,
    shareInfo,
    onClose,
}) => {
    const items: Array<{ icon: string; url: string }> = [
        {
            icon: '/share/facebook.png',
            url: `https://www.facebook.com/sharer/sharer.php?u=${shareInfo?.url}`,
        },
        {
            icon: '/share/whatsapp.png',
            url: `whatsapp://send?text=${shareInfo?.url}`,
        },
        {
            icon: '/share/telegram.png',
            url: `https://t.me/share/url?url=${shareInfo?.url}`, // &text=[TEXT]
        },
    ]

    return (
        <Popup
            active={active}
            setActive={setActive}
            title={shareInfo?.title}
            content={shareInfo?.content}
            actions={
                <div className="flex flex-col gap-[24px]">
                    <div className="flex gap-3">
                        {items.map(item => (
                            <a
                                key={item.url}
                                href={item.url}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <img src={item.icon} alt="icon" />
                            </a>
                        ))}
                    </div>
                    <InputCopy value={shareInfo?.url ?? ''} />
                </div>
            }
            onClose={onClose}
        />
    )
}

export default React.memo(SharePopup)

interface Props {
    active: boolean
    setActive: (active: boolean) => void
    shareInfo: ShareInfo | null
    onClose?: () => void
}

export interface ShareInfo {
    title: string
    content: string
    url: string
}
