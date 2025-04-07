import { useTranslation } from '@/shared/lib/translations'
import {
    createRef,
    RefObject,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react'
import { Swiper, SwiperRef, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import s from './index.module.scss'
import { EffectCoverflow, Pagination } from 'swiper/modules'
import classNames from 'classnames'
import { useLocalization } from '@/shared/lib/localization'
import { AboutCompanyPagination } from './slider-pagination'

export interface AboutCompanyItem {
    title: string
    presentation?: string
    video: string
    preview: string
}

const url = import.meta.env.VITE_STATIC_DATA_URL

export const AboutCompany = () => {
    const { t } = useTranslation()
    const { shortLocale: locale, systemLocale } = useLocalization()

    const items = useMemo(
        (): AboutCompanyItem[] => [
            {
                title: t('about.what-this'),
                presentation: `${url}/docs/project_presentation_${locale}.pdf`,
                video: `${url}/videos/main/${locale}.mp4`,
                preview: `${url}/videos/main/preview-${locale}.webp`,
            },
            {
                title: t('about.career'),
                presentation: `${url}/docs/partner_${locale}.pdf`,
                video: `${url}/videos/partner/${locale}.mp4`,
                preview: `${url}/videos/partner/preview-${locale}.webp`,
            },
            {
                title: t('about.support'),
                video: `${url}/videos/charity/${locale}.mp4`,
                preview: `${url}/videos/charity/preview-${locale}.webp`,
            },
            {
                title: t('about.relocation'),
                video: `${url}/videos/relocation/${locale}.mp4`,
                preview: `${url}/videos/relocation/preview-${locale}.webp`,
            },
            {
                title: t('about.balance-types'),
                video: `${url}/videos/balances/${locale}.mp4`,
                preview: `${url}/videos/balances/preview-${locale}.webp`,
            },
            {
                title: t('about.education-and-signals'),
                video: `${url}/videos/trading/${locale}.mp4`,
                preview: `${url}/videos/trading/preview-${locale}.webp`,
            },
        ],
        [t],
    )

    const swiperRef = useRef<SwiperRef>(null)
    const [realIndex, setRealIndex] = useState(0)

    const [isVideoPlaying, setIsVideoPlaying] = useState<boolean[]>(
        Array(items.length).fill(false),
    )
    const videoRefs = useRef<Array<RefObject<HTMLVideoElement | null>>>(
        Array(items.length)
            .fill('')
            .map(() => createRef()),
    )

    const goToSlide = (index: number) => {
        if (swiperRef.current) {
            swiperRef.current.swiper.slideToLoop(index)
        }
    }

    const handleVideoClick = (index: number) => {
        if (realIndex === index) {
            const videoElement = videoRefs.current[index]?.current
            if (!videoElement) return

            if (isVideoPlaying[index] && !videoElement.paused) {
                videoElement.pause()

                const newIsPlaying = [...isVideoPlaying]
                newIsPlaying[index] = !newIsPlaying[index]
                setIsVideoPlaying(newIsPlaying)
            } else {
                const newIsPlaying = [...isVideoPlaying]
                newIsPlaying[index] = !newIsPlaying[index]
                setIsVideoPlaying(newIsPlaying)

                setTimeout(() => videoElement.play(), 0)
            }
        } else {
            goToSlide(index)
        }
    }

    useEffect(() => {
        videoRefs.current.forEach((videoRef, index) => {
            if (
                index !== realIndex &&
                videoRef.current &&
                !videoRef.current.paused
            ) {
                videoRef.current.pause()
                const newIsPlaying = [...isVideoPlaying]
                newIsPlaying[index] = false
                setIsVideoPlaying(newIsPlaying)
            }
        })
    }, [realIndex, videoRefs])

    return (
        <section className={s.section}>
            <h1>{t('about.title')}</h1>

            <div className={s.wrapper}>
                <div className={s.slider}>
                    <Swiper
                        ref={swiperRef}
                        loop={true}
                        centeredSlides
                        spaceBetween={-90}
                        slidesPerView="auto"
                        wrapperClass={s.sliderWrapper}
                        slideActiveClass={s.active}
                        effect="coverflow"
                        modules={[EffectCoverflow, Pagination]}
                        allowTouchMove={true}
                        simulateTouch={false}
                        mousewheel={false}
                        navigation={false}
                        pagination={false}
                        keyboard={false}
                        grabCursor={false}
                        onSlideChange={({ realIndex }) =>
                            setRealIndex(realIndex)
                        }
                        coverflowEffect={{
                            rotate: 0,
                            stretch: 0,
                            depth: 100,
                            modifier: 1,
                            slideShadows: false,
                            scale: 0.5,
                        }}
                    >
                        {items.map((item, index) => (
                            <SwiperSlide
                                key={item.title}
                                className={classNames(s.slide, {
                                    [s.active]: realIndex === index,
                                })}
                            >
                                <video
                                    ref={videoRefs.current[index]}
                                    src={item.video}
                                    controls={
                                        realIndex === index &&
                                        isVideoPlaying[index]
                                    }
                                    poster={item.preview}
                                    onClick={() => handleVideoClick(index)}
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                <AboutCompanyPagination
                    items={items}
                    goToSlide={goToSlide}
                    realIndex={realIndex}
                />
            </div>
        </section>
    )
}
