import React, { FormEvent, useOptimistic, useState, useTransition } from 'react'
import s from './index.module.scss'
import { useTranslation } from '@/shared/lib/translations'
import ModuleLayout from '@/shared/ui/module-layout'
import Button from '@/shared/ui/button'
import Textarea from '@/shared/ui/textarea'
import { WithdrawTicket, WithdrawTicketComment } from '../../model/domain'
import { ticksToDate } from '@/shared/lib/datetime-converter'
import { toast } from 'react-toastify'
import { useCurrentUser } from '@/entities/user'
import { dateToTicksUTC } from '@/shared/lib/datetime-converter'
import { v4 as uuid } from 'uuid'
import { addTicketComment } from '../../api/add-ticket-comment'
import { TicketStatus } from '@/shared/ui/ticket-status-tag'

export const TicketComments: React.FC<Props> = ({
    className,
    addCommentToTicketState,
    ticket: { comments, id: ticketId, status },
}) => {
    const { t } = useTranslation()
    const { user } = useCurrentUser()
    const [comment, setComment] = useState('')
    const [isPending, startTransition] = useTransition()

    const [optimisticComments, addOptimisticComment] = useOptimistic(
        comments,
        (currentComments, newComment: WithdrawTicketComment) => [
            ...currentComments,
            newComment,
        ],
    )

    const onSubmit = (e: FormEvent) => {
        e.preventDefault()

        startTransition(async () => {
            const newComment: WithdrawTicketComment = {
                commentatorName: user.name,
                content: comment,
                createdAtUtc: dateToTicksUTC(new Date().toString())!,
                commentatorId: user.id,
                id: uuid(),
            }

            addOptimisticComment(newComment)

            try {
                await addTicketComment(ticketId, comment)
                addCommentToTicketState(newComment)
                setComment('')
                toast.success(t('common.saved'))
            } catch {
                toast.error(t('errors.something-went-wrong'))
            }
        })
    }

    const isTicketClosed = ['ClosedByUser', 'Rejected', 'ClosedSuccessfully'].includes(status)

    return (
        <ModuleLayout className={className}>
            <h3>{t('common.comments')}</h3>
            {optimisticComments.map(comment => (
                <Comment key={comment.id} comment={comment} />
            ))}

            {comments.length < 30 && (
                <form onSubmit={onSubmit}>
                    <Textarea
                        label={t('common.add-comment')}
                        placeholder={t('common.input-text-placeholder')}
                        value={comment}
                        onChange={setComment}
                        maxLength={512}
                        required
                        disabled={isTicketClosed}
                    />
                    <Button
                        type="submit"
                        className={s.btn}
                        disabled={isPending || isTicketClosed}
                    >
                        {t('common.send')}
                    </Button>
                </form>
            )}
        </ModuleLayout>
    )
}

interface Props {
    className?: string
    ticket: WithdrawTicket
    addCommentToTicketState: (comment: WithdrawTicketComment) => void
}

const Comment: React.FC<{ comment: WithdrawTicketComment }> = ({ comment }) => {
    return (
        <div className={s.comment}>
            <div className={s.avatar}>{comment.commentatorName[0]}</div>
            <div className={s.content}>
                <div className={s.head}>
                    <h4>{comment.commentatorName}</h4>
                    <span>
                        {ticksToDate(comment.createdAtUtc, 'datetime')}
                    </span>
                </div>
                <p>{comment.content}</p>
            </div>
        </div>
    )
}
