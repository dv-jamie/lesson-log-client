import { useEffect, useRef, useState } from "react";
import { File, Edit2 } from "lucide-react"
import styles from "./CardItem.module.css"

import { STATUS } from "../database/status"
import { categories } from "../database/categories";

function CardItem({ lectures }) {
    const [openMemoId, setOpenMemoId] = useState(null)
    const memoRefs = useRef({})

    useEffect(() => {
        if (!openMemoId) return
        
        const onOutsideClick = (e) => {
            if (openMemoId !== null) {
                const memoRef = memoRefs.current[openMemoId]
    
                if (memoRef && !memoRef.contains(e.target)) {
                    setOpenMemoId(null)
                }
            }
        }

        document.addEventListener("mousedown", onOutsideClick);
        return () => document.removeEventListener("mousedown", onOutsideClick)
    }, [openMemoId])
    
    const onMemoIconClick = (id) => {
        setOpenMemoId(id)
    }
    
    return (
        <>
            {lectures.map(lecture => {
                const { id, name, price, status, url, category_id, memo } = lecture
                
                const categoryName = categories
                    .find(category => category_id === category.id)
                    .name
                const isMemoEmpty = memo.length === 0

                return (
                    <li
                        key={id}
                        className={styles.card_item}
                    >
                        <div className={styles.card_header}>
                            <span className={`${styles.badge} ${styles[status]}`}>{STATUS[status]}</span>
                            
                            <div className={styles.icon_wrap}>
                                {!isMemoEmpty &&
                                    <File size={16} className={styles.icon} onClick={() => onMemoIconClick(id)} />
                                }
                                <Edit2 size={16} className={styles.icon} />
                            </div>

                            {!isMemoEmpty && (
                                <div
                                    ref={el => (memoRefs.current[id] = el)}
                                    className={`${styles.memo_tooltip} ${openMemoId === id ? "" : styles.hidden}`}
                                >
                                    {memo}
                                </div>
                            )}
                        </div>

                        <div className={styles.card_title}>{name}</div>

                        <div className={styles.card_footer} onClick={() => console.log("click")}>
                            <div
                                className={styles.category}
                                onClick={() => window.open(url, "_blank", "noopener,noreferrer")}
                            >
                                {categoryName}
                            </div>
                            <span>{price === 0 ? "무료" : `${price.toLocaleString()}원`}</span>
                        </div>
                    </li>
                )
            })}
        </>
    )
}

export default CardItem