import React, { useState, MouseEvent } from 'react'
import classNames from 'classnames'
import s from './index.module.scss'
import { useTranslation } from '@/shared/lib/translations'
import { AboutCompanyItem } from '../index'
import Button from '@/shared/ui/button'
import { svgIcons } from '@/shared/lib/svgIcons'
import SharePopup, { ShareInfo } from '@/shared/ui/share-popup'

export const AboutCompanyPagination: React.FC<Props> = ({
    goToSlide,
    items,
    realIndex,
}) => {
    const { t } = useTranslation()

    const swipeSlide = (e: MouseEvent<HTMLButtonElement>, step: -1 | 1) => {
        e.stopPropagation()

        if (realIndex + step > items.length - 1) {
            goToSlide(0)
        } else if (realIndex + step < 0) {
            goToSlide(items.length - 1)
        } else {
            goToSlide(realIndex + step)
        }
    }

    const [shareInfo, setShareInfo] = useState<ShareInfo | null>(null)
    const [sharePopupOpened, setSharePopupOpened] = useState(false)

    return (
        <div className={s.pagination}>
            {items.map((item, index) => (
                <div
                    className={classNames(s.item, {
                        [s.active]: realIndex === index,
                    })}
                    key={index}
                >
                    <div className={s.title} onClick={() => goToSlide(index)}>
                        <Button
                            variant="outlined"
                            className={classNames(s.btn, s.navigationBtn)}
                            onClick={e => swipeSlide(e, -1)}
                        >
                            {svgIcons.dropdownArrow}
                        </Button>

                        <span className={s.number}>{index + 1}</span>
                        <p>{item.title}</p>

                        <Button
                            variant="outlined"
                            className={classNames(s.btn, s.navigationBtn)}
                            onClick={e => swipeSlide(e, 1)}
                        >
                            {svgIcons.dropdownArrow}
                        </Button>
                    </div>

                    <div className={s.content}>
                        {item.presentation && (
                            <div>
                                <span>{item.title}</span>
                                <p>{t('about.presentation')}</p>
                                <div className="flex gap-[8px]">
                                    <a
                                        href={item.presentation}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <Button
                                            variant="outlined"
                                            className={s.btn}
                                            asChild
                                        >
                                            {svgIcons.download}
                                        </Button>
                                    </a>
                                    <Button
                                        variant="outlined"
                                        className={s.btn}
                                        onClick={() => {
                                            setShareInfo({
                                                url: item.presentation!,
                                                title: item.title,
                                                content: t(
                                                    'common.share-presentation',
                                                ),
                                            })
                                            setSharePopupOpened(true)
                                        }}
                                    >
                                        {svgIcons.share}
                                    </Button>
                                </div>
                            </div>
                        )}
                        <div>
                            <span>{item.title}</span>
                            <p>{t('about.video')}</p>
                            <div className="flex gap-[8px]">
                                <Button
                                    variant="outlined"
                                    className={s.btn}
                                    onClick={() => {
                                        setShareInfo({
                                            url: item.video,
                                            title: item.title,
                                            content: t('common.share-video'),
                                        })
                                        setSharePopupOpened(true)
                                    }}
                                >
                                    {svgIcons.share}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            <SharePopup
                active={sharePopupOpened}
                setActive={setSharePopupOpened}
                shareInfo={shareInfo}
                onClose={() => setShareInfo(null)}
            />
        </div>
    )
}

interface Props {
    goToSlide: (index: number) => void
    items: AboutCompanyItem[]
    realIndex: number
}
