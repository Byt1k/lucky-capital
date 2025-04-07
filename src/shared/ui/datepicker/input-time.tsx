import React, { useMemo } from 'react'
import { DatePickerProps, TimePicker } from 'antd'
import s from './index.module.scss'
import { svgIcons } from '../../lib/svgIcons'
import dayjs from 'dayjs'
import ru_RU from 'antd/locale/ru_RU'
import en_US from 'antd/locale/en_US'
import hi_IN from 'antd/locale/hi_IN'
import es_ES from 'antd/locale/es_ES'
import uk_UA from 'antd/locale/uk_UA'
import { useLocalization } from '../../lib/localization'
import classNames from 'classnames'

const InputTime: React.FC<Props> = ({
    value,
    onChange,
    required,
    label,
    minDate,
    isError,
    errorMessage,
}) => {
    const changeValue: DatePickerProps['onChange'] = (value, dateString) => {
        onChange(value?.toISOString())
    }

    const { systemLocale } = useLocalization()

    const locale = useMemo(() => {
        switch (systemLocale) {
            case 'ru-RU':
                return ru_RU
            case 'en-US':
                return en_US
            case 'es-ES':
                return es_ES
            case 'hi-IN':
                return hi_IN
            case 'uk-UA':
                return uk_UA
            default:
                return ru_RU
        }
    }, [systemLocale])

    return (
        <div className={s.dateTimePicker}>
            {label && <label>{label}</label>}
            <TimePicker
                format={'HH:mm'}
                value={value ? dayjs(value) : null}
                required={required}
                onChange={changeValue}
                locale={locale.DatePicker}
                suffixIcon={svgIcons.calendar}
                rootClassName={classNames(s.root, { [s.error]: isError })}
                minDate={minDate ? dayjs(minDate) : undefined}
            />
            {errorMessage && <p className={s.errorMessage}>{errorMessage}</p>}
        </div>
    )
}

export default InputTime

interface Props {
    value: string | null
    onChange: (value: string) => void
    required?: boolean
    label?: string
    minDate?: string
    errorMessage?: string | null
    isError?: boolean
}
