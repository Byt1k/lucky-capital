import { ReactElement, ReactNode, useState, useTransition } from 'react'
import s from './index.module.scss'
import classNames from 'classnames'
import { useTranslation } from '../../lib/translations'
import { svgIcons } from '../../lib/svgIcons'
import Input from '../input'

const Table = <T,>({
    data,
    columns,
    rowDisable,
    className,
    loading,
}: Props<T>): ReactElement => {
    const { t } = useTranslation()
    const [editMode, setEditMode] = useState<{
        rowIndex: number
        colIndex: number
    } | null>(null)
    const [isPending, startTransition] = useTransition()

    const submit = <T,>(
        formData: FormData,
        record: T,
        action: TableColumns<T>[number]['action'],
    ) => {
        const value = formData.get('value') as string

        startTransition(async () => {
            try {
                await action?.(record, value)
                setEditMode(null)
            } catch {
                //
            }
        })
    }

    return (
        <table className={classNames(s.table, className)}>
            <thead>
                <tr>
                    {columns?.map(column => (
                        <td key={column.key}>{column.name}</td>
                    ))}
                </tr>
            </thead>
            <tbody>
                {!data.length && loading && (
                    <tr>
                        <td colSpan={columns.length}>
                            <p>{t('common.loading')}...</p>
                        </td>
                    </tr>
                )}

                {!data?.length && !loading && (
                    <tr>
                        <td colSpan={columns.length}>
                            <p>{t('common.no-data')}</p>
                        </td>
                    </tr>
                )}

                {data?.map((row, rowIndex) => (
                    <tr
                        key={rowIndex}
                        className={classNames({
                            [s.disable]: rowDisable?.(row),
                        })}
                    >
                        {columns?.map((column, colIndex) => {
                            if (column.hidden) {
                                return null
                            }

                            return (
                                <td
                                    key={column.key}
                                    className={column.className}
                                >
                                    {!column.mobileTitleHidden &&
                                        !!column.name && (
                                            <span className={s.title}>
                                                {column.name}
                                            </span>
                                        )}
                                    <div className="flex items-center gap-5">
                                        {editMode?.rowIndex === rowIndex &&
                                        editMode?.colIndex === colIndex ? (
                                            <form
                                                className="flex items-center gap-3"
                                                action={formData =>
                                                    submit<T>(
                                                        formData,
                                                        data[rowIndex],
                                                        column.action,
                                                    )
                                                }
                                            >
                                                <Input
                                                    name="value"
                                                    defaultValue={String(
                                                        data[rowIndex][
                                                            column.dataIndex!
                                                        ],
                                                    )}
                                                    className={s.input}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setEditMode(null)
                                                    }
                                                >
                                                    {svgIcons.close}
                                                </button>
                                                <button
                                                    type="submit"
                                                    className={s.btnSubmit}
                                                    disabled={isPending}
                                                >
                                                    {svgIcons.check}
                                                </button>
                                            </form>
                                        ) : column.render ? (
                                            column.render(
                                                data[rowIndex],
                                                rowIndex,
                                            )
                                        ) : (
                                            (data[rowIndex][
                                                column.dataIndex!
                                            ] as ReactNode)
                                        )}

                                        {column.editable?.(
                                            data[rowIndex],
                                            rowIndex,
                                        ) && (
                                            <>
                                                {!(
                                                    editMode?.rowIndex ===
                                                        rowIndex &&
                                                    editMode?.colIndex ===
                                                        colIndex
                                                ) && (
                                                    <button
                                                        className="-mt-1"
                                                        onClick={() => {
                                                            setEditMode({
                                                                rowIndex,
                                                                colIndex,
                                                            })
                                                        }}
                                                    >
                                                        {svgIcons.edit}
                                                    </button>
                                                )}
                                            </>
                                        )}
                                    </div>
                                </td>
                            )
                        })}
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

export default Table

interface Props<T> {
    columns: TableColumns<T>
    data: T[]
    className?: string
    rowDisable?: (record: T) => boolean
    loading?: boolean
}

export type TableColumns<T> = Array<{
    name?: ReactNode
    dataIndex?: keyof T
    key: string
    render?: (record: T, index: number) => ReactNode
    editable?: (record: T, index: number) => boolean
    action?: (record: T, value: string) => Promise<void> | void
    hidden?: boolean
    className?: string
    mobileTitleHidden?: boolean
}>
