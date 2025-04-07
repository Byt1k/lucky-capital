import s from './index.module.scss'
import { svgIcons } from '@/shared/lib/svgIcons'
import classNames from 'classnames'
import { useClickOutside } from '@/shared/lib/click-outside'
import { useLocalization, Locale } from '@/shared/lib/localization'

export const SelectLocale = () => {
    const { ref, active, setActive } = useClickOutside()
    const { localesList, localesEntries, systemLocale, changeSystemLocale } =
        useLocalization()

    return (
        <div
            className={classNames(s.dropdown, { [s.opened]: active })}
            ref={ref}
        >
            <div
                className={classNames(s.value, s.item)}
                onClick={() => setActive(prev => !prev)}
            >
                <img src={localesList[systemLocale].icon} alt={systemLocale} />
                {svgIcons.dropdownArrow}
            </div>
            <div className={s.menu}>
                {localesEntries
                    .filter(([key]) => key !== systemLocale)
                    .map(([key, localeInfo]) => (
                        <div
                            key={key}
                            className={s.item}
                            onClick={() => changeSystemLocale(key)}
                        >
                            <img src={localeInfo.icon} alt={key} />
                        </div>
                    ))}
            </div>
        </div>
    )
}
