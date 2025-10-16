import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./Selectbox.module.css";

function Selectbox({ statusNames, selectedOption, setSelectedOption}) {
  const [isOpenSelectbox, setIsOpenSelectbox] = useState(false)
  const selectboxRef = useRef(null)

  useEffect(() => {
    if (!isOpenSelectbox) return
    
    const onOutsideClick = (e) => {
      if (selectboxRef.current && !selectboxRef.current.contains(e.target)) {
        setIsOpenSelectbox(false);
      }
    }

     document.addEventListener("mousedown", onOutsideClick);
  }, [])

  const onOptionClick = (statusName) => {
    setSelectedOption(statusName)
    setIsOpenSelectbox(prev => !prev)
  }

  return (
    <div ref={selectboxRef} className={styles.selectbox}>
      <button
        className={styles.select_button}
        onClick={() => setIsOpenSelectbox(prev => !prev)}
      >
        {selectedOption}
        <ChevronDown size={22} className={styles.icon} />
      </button>

      {isOpenSelectbox && 
        <ul className={styles.options}>
            {statusNames.map((statusName, i) => (
              <li
              key={i}
              className={statusName === selectedOption ? styles.selected_option : "" }
              onClick={e => onOptionClick(statusName)}
            >
              {statusName}
            </li>
            ))}
        </ul>
      }
    </div>
  )
}

export default Selectbox
