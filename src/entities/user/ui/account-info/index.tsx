import React, { useTransition } from 'react'
import { useTranslation } from '@/shared/lib/translations'
import Button from '@/shared/ui/button'
import ModuleLayout from '@/shared/ui/module-layout'
import AssociationList, {
    AssociationListType,
} from '@/shared/ui/association-list'
import { ticksToDate } from '@/shared/lib/datetime-converter'
import { UserEntity, userRolesList } from '../../model/domain'
import { disableAccount } from '../../api/disable-account'
import { toast } from 'react-toastify'
import s from './index.module.scss'
import { Link } from 'react-router-dom'
import { routes } from '@/kernel/routes'
import { useCurrentUser } from '../../model/use-current-user'

export const AccountInfo: React.FC<Props> = React.memo(
    ({ className, user, refreshUser }) => {
        const { t } = useTranslation()
        const { user: currentUser } = useCurrentUser()

        const items: AssociationListType<'common'> = {
            'common.id': user.accountId,
            'common.name': user.name,
            'common.email': user.email,
            'common.telegram': user.telegramUsername || undefined,
            'common.whatsapp': user.whatsAppPhoneNumber || undefined,

            'common.language': user.preferredCulture,
            'common.timezone': user.timezoneOffset,

            'common.role': t(userRolesList[user.role]),
            'common.registration-date': ticksToDate(user.createdAtUtc, 'datetime'),
        }

        const [isPending, startTransition] = useTransition()

        const toggleActive = () => {
            startTransition(async () => {
                try {
                    await disableAccount(user.id, !user.isDisabled)
                    refreshUser()
                    toast.success(t('common.saved'))
                } catch {
                    toast.error(t('errors.something-went-wrong'))
                }
            })
        }

        return (
            <ModuleLayout className={className}>
                <div className={s.head}>
                    <h3>{t('user.account-info')}</h3>

                    {((currentUser.role === 'lc-admin') || (currentUser.role === 'lc-sys-admin' && user.role === 'lc-user')) && (
                        <Link to={routes.admin.accountEditor({ id: user.id })}>
                            {t('common.edit')}
                        </Link>
                    )}
                </div>
                <AssociationList items={items} />
                {user.role !== 'lc-admin' && (
                    <Button
                        className={s.deactivateBtn}
                        onClick={toggleActive}
                        disabled={isPending}
                    >
                        {t(
                            `user.${user.isDisabled ? 'activate' : 'deactivate'}`,
                        )}
                    </Button>
                )}
            </ModuleLayout>
        )
    },
)

interface Props {
    className?: string
    user: UserEntity
    refreshUser: () => void
}
