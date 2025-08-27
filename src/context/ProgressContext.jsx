import { createContext, useContext, useState, useEffect } from 'react'

const ProgressContext = createContext()

export function useProgress() {
  const context = useContext(ProgressContext)
  if (!context) {
    throw new Error('useProgress must be used within ProgressProvider')
  }
  return context
}

export function ProgressProvider({ children }) {
  const [studiedKanji, setStudiedKanji] = useState(() => {
    const saved = localStorage.getItem('studiedKanji')
    return saved ? JSON.parse(saved) : []
  })

  const [examScores, setExamScores] = useState(() => {
    const saved = localStorage.getItem('examScores')
    return saved ? JSON.parse(saved) : []
  })

  const [dailyStreak, setDailyStreak] = useState(() => {
    const saved = localStorage.getItem('dailyStreak')
    return saved ? JSON.parse(saved) : { count: 0, lastDate: null }
  })

  useEffect(() => {
    localStorage.setItem('studiedKanji', JSON.stringify(studiedKanji))
  }, [studiedKanji])

  useEffect(() => {
    localStorage.setItem('examScores', JSON.stringify(examScores))
  }, [examScores])

  useEffect(() => {
    localStorage.setItem('dailyStreak', JSON.stringify(dailyStreak))
  }, [dailyStreak])

  const addStudiedKanji = (kanji) => {
    if (!studiedKanji.includes(kanji)) {
      setStudiedKanji([...studiedKanji, kanji])
    }
  }

  const addExamScore = (score) => {
    setExamScores([...examScores, { ...score, date: new Date().toISOString() }])
  }

  const updateDailyStreak = () => {
    const today = new Date().toDateString()
    const lastDate = dailyStreak.lastDate
    
    if (lastDate !== today) {
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      const isConsecutive = lastDate === yesterday.toDateString()
      
      setDailyStreak({
        count: isConsecutive ? dailyStreak.count + 1 : 1,
        lastDate: today
      })
    }
  }

  const value = {
    studiedKanji,
    examScores,
    dailyStreak,
    addStudiedKanji,
    addExamScore,
    updateDailyStreak
  }

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  )
}

export default ProgressContext