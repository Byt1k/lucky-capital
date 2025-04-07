import React, {
    startTransition,
    useCallback,
    useEffect,
    useOptimistic,
    useState,
} from 'react'
import s from './index.module.scss'
import { useTranslation } from '@/shared/lib/translations'
import { Link } from 'react-router-dom'
import { routes } from '@/kernel/routes'
import Button from '@/shared/ui/button'
import { svgIcons } from '@/shared/lib/svgIcons'
import { getPaymentDetailsList } from '../../api/get-payment-details-list'
import { deletePaymentDetails } from '../../api/delete-payment-detail'
import { parsePaymentDetail, PaymentDetail } from '../../model/domain'
import ModuleLayout from '@/shared/ui/module-layout'
import { toast } from 'react-toastify'
import PopupConfirm from '@/shared/ui/popup-confirm'

export const PaymentDetails: React.FC<Props> = ({ className }) => {
    const { t } = useTranslation()
    const [list, setList] = useState<PaymentDetail[]>([])
    const [isPending, setIsPending] = useState(true)

    useEffect(() => {
        getPaymentDetailsList()
            .then(res => setList(res))
            .catch(() => setList([]))
            .finally(() => setIsPending(false))
    }, [])

    const [optimisticList, dispatchOptimisticDelete] = useOptimistic(
        list,
        (currentList, idToDelete: string) =>
            currentList.filter(item => item.id !== idToDelete),
    )

    const handleDelete = useCallback(async (id: string) => {
        startTransition(async () => {
            dispatchOptimisticDelete(id)

            try {
                await deletePaymentDetails(id)
                setList(prev => prev.filter(item => item.id !== id))
                toast.success(t('common.deleted'))
            } catch {
                toast.error(t('errors.something-went-wrong'))
            }
        })
    }, [])

    return (
        <ModuleLayout className={className}>
            <h3>{t('user.payment-details')}</h3>
            <div className={s.grid}>
                {isPending ? (
                    <p>{t('common.loading')}</p>
                ) : optimisticList.length ? (
                    optimisticList.map(item => (
                        <PaymentDetailsItem
                            key={item.id}
                            item={item}
                            handleDelete={handleDelete}
                        />
                    ))
                ) : (
                    <p>{t('payment-details.no-payment-details')}</p>
                )}
            </div>
            <Link to={routes.user.createPaymentDetail()} className={s.btn}>
                <Button asChild>{t('common.add')}</Button>
            </Link>
        </ModuleLayout>
    )
}

function PaymentDetailsItem({
    item,
    handleDelete,
}: {
    item: PaymentDetail
    handleDelete: (id: string) => void
}) {
    const { t } = useTranslation()

    return (
        <div className={s.item}>
            <div className={s.icon}>
                {item.type === 'BankCard' && svgIcons.paymentDetails.bankCard}
                {item.type === 'CryptoAddress' &&
                    svgIcons.paymentDetails.crypto}
            </div>
            <div className={s.content}>
                <p>{item.currency}</p>
                <h4>{item.name}</h4>
                {/*<p>{parsePaymentDetail(item)}</p>*/}
            </div>
            <PopupConfirm
                title={t('payment-details.deleting-payment-details-title')}
                description={t('payment-details.deleting-payment-details-description', { name: item.name })}
                onOk={() => handleDelete(item.id)}
            >
                <button>{svgIcons.trash}</button>
            </PopupConfirm>
        </div>
    )
}

interface Props {
    className?: string
}
