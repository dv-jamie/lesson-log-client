import styles from "./FilterBar.module.css";

function FilterBar({
    categories,
    selectedCategoryIds,
    setSelectedCategoryIds
}) {
    const onCategoryClick = (id) => {
        const isSelected = selectedCategoryIds.includes(id)

        if (isSelected) {
            setSelectedCategoryIds(selectedCategoryIds.filter(
                categoryId => id !== categoryId
            ))
        } else {
            setSelectedCategoryIds(prev => [...prev, id])
        }
    }

    return (
        <ul className={styles.filterBar}>
            {/* <li
                className={selectedCategoryIds.length === 0 ? styles.selected : ""}
                onClick={() => setSelectedCategoryIds([])}
            >
                전체
            </li> */}

            {categories && categories.map(category => {
                const { id, name } = category
                const isSelected = selectedCategoryIds.includes(id)

                return (
                    <li
                        key={id}
                        className={isSelected ? styles.selected : ""}
                        onClick={() => onCategoryClick(id)}
                    >
                        {name}
                    </li>
                )
            })}
        </ul>
    )
}

export default FilterBar