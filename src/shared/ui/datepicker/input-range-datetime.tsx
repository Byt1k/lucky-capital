import React, { useMemo } from 'react'
import { DatePicker } from 'antd'
import type { GetProps } from 'antd'
import s from './index.module.scss'
import { svgIcons } from '../../lib/svgIcons'
import dayjs from 'dayjs'
import { useLocalization } from '../../lib/localization'
import ru_RU from 'antd/locale/ru_RU'
import en_US from 'antd/locale/en_US'
import es_ES from 'antd/locale/es_ES'
import hi_IN from 'antd/locale/hi_IN'
import uk_UA from 'antd/locale/uk_UA'
import classNames from 'classnames'

type RangePickerProps = GetProps<typeof DatePicker.RangePicker>

const { RangePicker } = DatePicker

const InputRangeDateTime: React.FC<Props> = ({
    value: { startDate, endDate },
    onChange,
    showTime,
    required,
    label,
    minDate,
    isError,
    errorMessage,
    className,
}) => {
    const changeValue = (value: RangePickerProps['value']) => {
        onChange({
            startDate: value?.[0] ? value[0].format('YYYY-MM-DD HH:mm') : null,
            endDate: value?.[1] ? value[1].format('YYYY-MM-DD HH:mm') : null,
        })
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
        <div className={classNames(s.dateTimePicker, className)}>
            {label && <label>{label}</label>}
            <RangePicker
                showTime={showTime ? { format: 'HH:mm' } : undefined}
                format={showTime ? 'DD-MM-YYYY HH:mm' : 'DD-MM-YYYY'}
                value={[
                    startDate ? dayjs(startDate) : null,
                    endDate ? dayjs(endDate) : null,
                ]}
                required={required}
                onChange={changeValue}
                onOk={changeValue}
                locale={locale.DatePicker}
                suffixIcon={svgIcons.calendar}
                rootClassName={classNames(s.root, { [s.error]: isError })}
                minDate={minDate ? dayjs(minDate) : undefined}
            />
            {errorMessage && <p className={s.errorMessage}>{errorMessage}</p>}
        </div>
    )
}

export default InputRangeDateTime

interface Props {
    value: RangeDateTimeValue
    onChange: (value: RangeDateTimeValue) => void
    showTime?: boolean
    required?: boolean
    label?: string
    minDate?: string
    errorMessage?: string | null
    isError?: boolean
    className?: string
}

export interface RangeDateTimeValue {
    startDate: string | null
    endDate: string | null
}
