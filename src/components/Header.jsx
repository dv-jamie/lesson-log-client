import { Plus, Search } from "lucide-react"
import styles from "./Header.module.css"

function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.header_logo}>LessonLog</h1>
      <div className={styles.header_icon_wrap}>
        <Plus size={22} className={styles.icon} />
        {/* <Search size={20} className={styles.icon} /> */}
      </div>
    </header>
  )
}

export default Header
