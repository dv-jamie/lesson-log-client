import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Selectbox from '../components/Selectbox'
import FilterBar from '../components/FilterBar'
import CardItem from '../components/CardItem'
import styles from './MainPage.module.css'

import { STATUS } from "../database/status";
import { categories } from "../database/categories";
import { lectures } from "../database/lectures";

function MainPage() {
  const [selectedCategoryIds, setSelectedCategoryIds] = useState([])
  const [filteredLectures, setFilteredLectures] = useState([])
  const [totalPrice, setTotalPrice] = useState(0)
  const [selectedOption, setSelectedOption] = useState(STATUS.IN_PROGRESS)

  useEffect(() => {
    const getFilteredLectures = () => {
      return lectures.filter(lecture => {
        const matchStatus =
          selectedOption === STATUS.ALL || STATUS[lecture.status] === selectedOption
        const matchCategory =
          selectedCategoryIds.length === 0 || selectedCategoryIds.includes(lecture.category_id)

        return matchStatus && matchCategory
      })
    }

    setFilteredLectures(() => getFilteredLectures())
  }, [selectedCategoryIds, selectedOption])

  
  useEffect(() => {
    const getTotalPrice = () => {
      let sum = 0
      
      filteredLectures.forEach(lecture => {
        sum += lecture.price
      })

      return sum
    }

    setTotalPrice(() => getTotalPrice())
  }, [filteredLectures])

  return (
    <div className={styles.container}>
        <Header />

        <div className={styles.info_wrap}>
          <Selectbox
            statusNames={Object.values(STATUS)}
            selectedOption={selectedOption}
            setSelectedOption={setSelectedOption}
          />

          <div className={styles.info}>
            <span>{filteredLectures.length}</span>
            개ㆍ
            <span>{totalPrice.toLocaleString()}</span>
            원
          </div>
        </div>

        <FilterBar
          categories={categories}
          selectedCategoryIds={selectedCategoryIds}
          setSelectedCategoryIds={setSelectedCategoryIds}
        />

        <ul className={styles.card_list}>
          <CardItem lectures={filteredLectures} />
        </ul>
    </div>
  )
}

export default MainPage
