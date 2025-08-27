import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Eye, EyeOff, RefreshCw, Check, X } from 'lucide-react'
import { kanjiData, getRandomKanji } from '../data/kanjiData'
import { useProgress } from '../context/ProgressContext'

function StudyPage() {
  const { addStudiedKanji, updateDailyStreak } = useProgress()
  const [currentKanjis, setCurrentKanjis] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [mode, setMode] = useState('reading')
  const [userAnswer, setUserAnswer] = useState('')
  const [feedback, setFeedback] = useState('')
  const [studyHistory, setStudyHistory] = useState([])

  useEffect(() => {
    loadNewSet()
    updateDailyStreak()
  }, [])

  const loadNewSet = () => {
    setCurrentKanjis(getRandomKanji(20))
    setCurrentIndex(0)
    setShowAnswer(false)
    setUserAnswer('')
    setFeedback('')
    setStudyHistory([])
  }

  const currentKanji = currentKanjis[currentIndex]

  const handleNext = () => {
    if (currentKanji) {
      addStudiedKanji(currentKanji.kanji)
    }
    if (currentIndex < currentKanjis.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setShowAnswer(false)
      setUserAnswer('')
      setFeedback('')
    } else {
      loadNewSet()
    }
  }

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setShowAnswer(false)
      setUserAnswer('')
      setFeedback('')
    }
  }

  const checkAnswer = () => {
    if (!currentKanji || !userAnswer.trim()) return

    let isCorrect = false
    if (mode === 'reading') {
      const correctAnswers = [currentKanji.yomi, currentKanji.kun].filter(a => a)
      isCorrect = correctAnswers.some(answer => 
        answer.toLowerCase().includes(userAnswer.trim().toLowerCase()) ||
        userAnswer.trim().toLowerCase().includes(answer.toLowerCase())
      )
    } else if (mode === 'meaning') {
      isCorrect = currentKanji.meaning.toLowerCase().includes(userAnswer.trim().toLowerCase()) ||
                  userAnswer.trim().toLowerCase().includes(currentKanji.meaning.toLowerCase())
    } else if (mode === 'writing') {
      isCorrect = currentKanji.kanji === userAnswer.trim()
    }

    setFeedback(isCorrect ? 'correct' : 'incorrect')
    setStudyHistory([...studyHistory, { kanji: currentKanji.kanji, correct: isCorrect }])
    
    setTimeout(() => {
      if (isCorrect) {
        handleNext()
      } else {
        setShowAnswer(true)
      }
    }, 1000)
  }

  if (!currentKanji) {
    return (
      <div className="flex items-center justify-center h-64">
        <button
          onClick={loadNewSet}
          className="flex items-center space-x-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
        >
          <RefreshCw size={20} />
          <span>新しいセットを読み込む</span>
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">漢字学習</h2>
          <div className="flex space-x-2">
            <button
              onClick={() => setMode('reading')}
              className={`px-4 py-2 rounded ${
                mode === 'reading'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              読み
            </button>
            <button
              onClick={() => setMode('meaning')}
              className={`px-4 py-2 rounded ${
                mode === 'meaning'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              意味
            </button>
            <button
              onClick={() => setMode('writing')}
              className={`px-4 py-2 rounded ${
                mode === 'writing'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              書き
            </button>
          </div>
        </div>

        <div className="text-center mb-4">
          <span className="text-sm text-gray-500">
            {currentIndex + 1} / {currentKanjis.length}
          </span>
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-12 mb-6">
          <div className="text-center">
            {mode === 'writing' ? (
              <div>
                <p className="text-xl text-gray-700 mb-4">
                  次の読みの漢字を書いてください
                </p>
                <div className="text-3xl font-bold text-indigo-600">
                  {currentKanji.yomi}
                  {currentKanji.kun && ` / ${currentKanji.kun}`}
                </div>
                <p className="text-lg text-gray-600 mt-2">
                  意味: {currentKanji.meaning}
                </p>
              </div>
            ) : (
              <div className="text-8xl font-bold text-indigo-600">
                {currentKanji.kanji}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {mode === 'reading' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                読み方を入力してください
              </label>
              <input
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${
                  feedback === 'correct'
                    ? 'border-green-500 bg-green-50'
                    : feedback === 'incorrect'
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-300'
                }`}
                placeholder="ひらがなまたはカタカナで入力"
              />
            </div>
          )}

          {mode === 'meaning' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                意味を入力してください
              </label>
              <input
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${
                  feedback === 'correct'
                    ? 'border-green-500 bg-green-50'
                    : feedback === 'incorrect'
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-300'
                }`}
                placeholder="漢字の意味を入力"
              />
            </div>
          )}

          {mode === 'writing' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                漢字を入力してください
              </label>
              <input
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
                className={`w-full px-4 py-2 border rounded-lg text-2xl focus:ring-2 focus:ring-indigo-500 ${
                  feedback === 'correct'
                    ? 'border-green-500 bg-green-50'
                    : feedback === 'incorrect'
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-300'
                }`}
                placeholder="漢字を入力"
              />
            </div>
          )}

          {feedback && (
            <div className={`flex items-center justify-center space-x-2 py-2 ${
              feedback === 'correct' ? 'text-green-600' : 'text-red-600'
            }`}>
              {feedback === 'correct' ? (
                <><Check size={20} /> <span>正解！</span></>
              ) : (
                <><X size={20} /> <span>不正解</span></>
              )}
            </div>
          )}

          <button
            onClick={checkAnswer}
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
          >
            答えを確認
          </button>

          {showAnswer && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-bold text-blue-900 mb-2">正解:</h3>
              <div className="space-y-1">
                {mode !== 'writing' && (
                  <p className="text-blue-800">
                    <span className="font-medium">漢字:</span> {currentKanji.kanji}
                  </p>
                )}
                <p className="text-blue-800">
                  <span className="font-medium">読み:</span> {currentKanji.yomi}
                  {currentKanji.kun && ` / ${currentKanji.kun}`}
                </p>
                <p className="text-blue-800">
                  <span className="font-medium">意味:</span> {currentKanji.meaning}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-between items-center mt-6">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={20} />
            <span>前の漢字</span>
          </button>

          <button
            onClick={() => setShowAnswer(!showAnswer)}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
          >
            {showAnswer ? <EyeOff size={20} /> : <Eye size={20} />}
            <span>{showAnswer ? '答えを隠す' : '答えを見る'}</span>
          </button>

          <button
            onClick={handleNext}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            <span>次の漢字</span>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {studyHistory.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">学習履歴</h3>
          <div className="flex flex-wrap gap-2">
            {studyHistory.map((item, index) => (
              <div
                key={index}
                className={`px-3 py-1 rounded ${
                  item.correct
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {item.kanji}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default StudyPage