// Константы для преобразования
const TICKS_PER_MILLISECOND = 10000 // 1 миллисекунда = 10,000 ticks
const EPOCH_OFFSET = 621355968000000000 // Разница между 0001-01-01 и 1970-01-01 в ticks
const TICKS_DIFF_DAY = 863990000000 // Сутки без одной секунды
export const TICKS_DAY = 864000000000 // Сутки

// Функция для преобразования Date в Ticks
export function dateToTicksUTC(d: string | null, params?: { inclusive?: true, convertToUTC?: boolean }) {
    if (!d) return

    const date = new Date(d)

    // Получаем количество миллисекунд с 1970-01-01
    let millisecondsSinceEpoch = date.getTime()

    if (!params?.convertToUTC) {
        const timezoneOffset = date.getTimezoneOffset() * 60 * 1000 // в милисекундах
        millisecondsSinceEpoch = millisecondsSinceEpoch - timezoneOffset
    }

    // Преобразуем миллисекунды в ticks и добавляем смещение эпохи
    let res = millisecondsSinceEpoch * TICKS_PER_MILLISECOND + EPOCH_OFFSET

    if (params?.inclusive) {
        const offset = res % TICKS_DAY
        res = res - offset + TICKS_DIFF_DAY
    }

    return res
}

// Функция для преобразования Ticks в Date
export function ticksToDate(ticks: number | null, format: 'date' | 'datetime' = 'date') {
    if (!ticks) return
    // Вычитаем смещение эпохи и преобразуем ticks в миллисекунды
    const millisecondsSinceEpoch =
        (ticks - EPOCH_OFFSET) / TICKS_PER_MILLISECOND
    // Создаем объект Date из миллисекунд
    const date = new Date(millisecondsSinceEpoch)

    // Получаем компоненты даты
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0') // Месяцы 0-11 → +1
    const year = date.getFullYear()

    // Если нужен только формат даты (dd-mm-yyyy)
    if (format === 'date') {
        return `${day}-${month}-${year}`
    }
    // Если нужен полный формат (dd-mm-yyyy hh:mm:ss)
    else {
        const hours = String(date.getHours()).padStart(2, '0')
        const minutes = String(date.getMinutes()).padStart(2, '0')
        const seconds = String(date.getSeconds()).padStart(2, '0')
        return `${day}-${month}-${year} \n${hours}:${minutes}:${seconds}`
    }
}

// Функция для преобразования времени в секунды
export function timeToSecondsUTC(datetime: string | null) {
    if (!datetime) return;

    const date = new Date(datetime)
    const timezoneOffset = date.getTimezoneOffset() / 60 // в часах

    const hours = (date.getUTCHours() - timezoneOffset) % 24
    const minutes = date.getUTCMinutes()
    const seconds = date.getUTCSeconds()

    return hours * 3600 + minutes * 60 + seconds
}

// Получение начала дня
export function getStartOfDay(date?: string) {
    const startDate = date ? new Date(date) : new Date()
    startDate.setHours(0, 0, 0, 0)
    return startDate
}
