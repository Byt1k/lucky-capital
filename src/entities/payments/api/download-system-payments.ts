import { axiosInstance } from '@/kernel/axios-instance'
import { PaginationResponse } from '@/kernel/axios-instance'
import { SystemBalanceType } from '@/entities/balance'
import { formatQueryParams } from '@/shared/lib/formatQueryParams'
import { SystemPayment } from '../model/domain'

export const downloadSystemPayments = async (params: Params): Promise<void> => {
    const response = await axiosInstance.get(
        '/payments/system-charge/download/excel' + formatQueryParams(params),
        { responseType: 'blob' },
    )

    const blob = new Blob([response.data])
    const url = window.URL.createObjectURL(blob)

    // Определение имени файла и типа
    const contentDisposition = response.headers['content-disposition']
    let filename = 'payments.xlsx' // Имя по умолчанию
    if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="(.+)"/)
        if (filenameMatch && filenameMatch.length === 2) {
            filename = filenameMatch[1]
        }
    }

    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', filename)
    document.body.appendChild(link)
    link.click()

    window.URL.revokeObjectURL(url)
    document.body.removeChild(link)
}

interface Params {
    page: number
    pageSize: number
    balanceName: SystemBalanceType
    startFrom?: number
    startTo?: number
}
