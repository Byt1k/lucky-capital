import React, { createRef, RefObject, useRef, useState } from 'react'
import s from './index.module.scss'
import { svgIcons } from '../../lib/svgIcons'
import classNames from 'classnames'

const Accordion: React.FC<Props> = ({ items }) => {
    const [selectedItemIndex, setSelectedItemIndex] = useState<number>()
    const contentRefs = useRef<Array<RefObject<HTMLDivElement | null>>>(
        Array(items.length)
            .fill(null)
            .map(() => createRef()),
    )

    return (
        <div className={s.accordion}>
            {items.map((item, index) => (
                <div
                    key={index}
                    className={classNames(s.item, {
                        [s.active]: index === selectedItemIndex,
                    })}
                >
                    <div
                        className={s.title}
                        onClick={() =>
                            setSelectedItemIndex(prev =>
                                prev === index ? undefined : index,
                            )
                        }
                    >
                        {item.title}
                        {svgIcons.dropdownArrow}
                    </div>
                    <div
                        className={s.content}
                        ref={contentRefs.current[index]}
                        style={{
                            maxHeight:
                                index === selectedItemIndex &&
                                contentRefs.current[index]
                                    ? contentRefs.current[index].current
                                          ?.scrollHeight + 'px'
                                    : '0px',
                        }}
                    >
                        <div>{item.content}</div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default React.memo(Accordion)

interface Props {
    items: AccordionItem[]
}

export interface AccordionItem {
    title: React.ReactNode
    content: React.ReactNode
}
