import { toast } from 'react-toastify'
import { useTranslation } from './translations'

export const useCopyText = () => {
    const { t } = useTranslation()

    const copyText = async (value: string) => {
        try {
            await window.navigator.clipboard.writeText(value)
            toast.success(t('common.copied'))
        } catch {
            toast.success(t('errors.something-went-wrong'))
        }
    }

    return { copyText }
}
