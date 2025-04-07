import React, { useMemo } from 'react'
import { DatePicker, DatePickerProps } from 'antd'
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

const InputDateTime: React.FC<Props> = ({
    value,
    onChange,
    showTime,
    required,
    label,
    minDate,
    maxDate,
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
            <DatePicker
                showTime={showTime ? { format: 'HH:mm' } : undefined}
                format={showTime ? 'DD-MM-YYYY HH:mm' : 'DD-MM-YYYY'}
                value={value ? dayjs(value) : null}
                required={required}
                onChange={changeValue}
                locale={locale.DatePicker}
                suffixIcon={svgIcons.calendar}
                rootClassName={classNames(s.root, { [s.error]: isError })}
                minDate={minDate ? dayjs(minDate) : undefined}
                maxDate={maxDate ? dayjs(maxDate) : undefined}
            />
            {errorMessage && <p className={s.errorMessage}>{errorMessage}</p>}
        </div>
    )
}

export default InputDateTime

interface Props {
    value: string | null
    onChange: (value: string) => void
    showTime?: boolean
    required?: boolean
    label?: string
    minDate?: string
    maxDate?: string
    errorMessage?: string | null
    isError?: boolean
}
