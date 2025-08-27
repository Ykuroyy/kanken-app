import { useState, useEffect } from 'react'
import { Clock, CheckCircle, XCircle, RotateCcw } from 'lucide-react'
import { getRandomKanji } from '../data/kanjiData'
import { useProgress } from '../context/ProgressContext'

function ExamPage() {
  const { addExamScore } = useProgress()
  const [examState, setExamState] = useState('ready')
  const [questions, setQuestions] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState([])
  const [timeLeft, setTimeLeft] = useState(60 * 60)
  const [startTime, setStartTime] = useState(null)
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [userInput, setUserInput] = useState('')
  const [results, setResults] = useState(null)

  useEffect(() => {
    let timer
    if (examState === 'inProgress' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            finishExam()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(timer)
  }, [examState, timeLeft])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const generateExam = () => {
    const kanjis = getRandomKanji(30)
    const examQuestions = []

    kanjis.forEach((kanji, index) => {
      const questionType = index % 4
      
      if (questionType === 0) {
        const wrongAnswers = getRandomKanji(3).filter(k => k.id !== kanji.id)
        examQuestions.push({
          id: index,
          type: 'reading',
          question: `次の漢字の読み方で正しいものを選んでください: ${kanji.kanji}`,
          options: [kanji.yomi, ...wrongAnswers.map(k => k.yomi)].sort(() => Math.random() - 0.5),
          correct: kanji.yomi,
          kanji: kanji.kanji
        })
      } else if (questionType === 1) {
        const wrongAnswers = getRandomKanji(3).filter(k => k.id !== kanji.id)
        examQuestions.push({
          id: index,
          type: 'meaning',
          question: `次の漢字の意味で正しいものを選んでください: ${kanji.kanji}`,
          options: [kanji.meaning, ...wrongAnswers.map(k => k.meaning)].sort(() => Math.random() - 0.5),
          correct: kanji.meaning,
          kanji: kanji.kanji
        })
      } else if (questionType === 2) {
        examQuestions.push({
          id: index,
          type: 'writing',
          question: `次の読み方に対応する漢字を書いてください: ${kanji.yomi}`,
          correct: kanji.kanji,
          meaning: kanji.meaning
        })
      } else {
        const wrongKanjis = getRandomKanji(3).filter(k => k.id !== kanji.id)
        examQuestions.push({
          id: index,
          type: 'kanji',
          question: `次の意味を表す漢字で正しいものを選んでください: ${kanji.meaning}`,
          options: [kanji.kanji, ...wrongKanjis.map(k => k.kanji)].sort(() => Math.random() - 0.5),
          correct: kanji.kanji,
          meaning: kanji.meaning
        })
      }
    })

    setQuestions(examQuestions)
    setAnswers(new Array(examQuestions.length).fill(''))
  }

  const startExam = () => {
    generateExam()
    setExamState('inProgress')
    setCurrentQuestion(0)
    setTimeLeft(60 * 60)
    setStartTime(Date.now())
    setResults(null)
  }

  const submitAnswer = () => {
    const answer = questions[currentQuestion].type === 'writing' ? userInput : selectedAnswer
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = answer
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer('')
      setUserInput('')
    } else {
      finishExam(newAnswers)
    }
  }

  const finishExam = (finalAnswers = answers) => {
    const endTime = Date.now()
    const timeTaken = Math.floor((endTime - startTime) / 1000)
    
    let correct = 0
    const detailedResults = questions.map((q, index) => {
      const userAnswer = finalAnswers[index]
      const isCorrect = userAnswer.trim().toLowerCase() === q.correct.toLowerCase()
      if (isCorrect) correct++
      return {
        question: q,
        userAnswer,
        correct: isCorrect
      }
    })

    const score = Math.round((correct / questions.length) * 200)
    const passed = score >= 120

    const examResult = {
      score,
      correct,
      total: questions.length,
      passed,
      timeTaken,
      details: detailedResults
    }

    setResults(examResult)
    setExamState('finished')
    addExamScore(examResult)
  }

  const resetExam = () => {
    setExamState('ready')
    setQuestions([])
    setCurrentQuestion(0)
    setAnswers([])
    setSelectedAnswer('')
    setUserInput('')
    setResults(null)
  }

  if (examState === 'ready') {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">漢検3級 模擬試験</h2>
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6 mb-8">
            <h3 className="text-xl font-bold text-indigo-900 mb-4">試験の概要</h3>
            <div className="space-y-2 text-left text-indigo-800">
              <p>・ 問題数: 30問</p>
              <p>・ 制限時間: 60分</p>
              <p>・ 合格点: 120点（200点満点）</p>
              <p>・ 問題形式: 選択式 + 記述式</p>
            </div>
          </div>
          <button
            onClick={startExam}
            className="bg-indigo-600 text-white px-8 py-4 text-lg rounded-lg hover:bg-indigo-700"
          >
            試験を開始する
          </button>
        </div>
      </div>
    )
  }

  if (examState === 'finished' && results) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold text-center mb-8">試験結果</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg p-6 text-center">
              <div className="text-4xl font-bold mb-2">{results.score}点</div>
              <div className="text-lg">（200点満点）</div>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span>正答数:</span>
                <span className="font-bold">{results.correct} / {results.total}</span>
              </div>
              <div className="flex justify-between">
                <span>正答率:</span>
                <span className="font-bold">{Math.round((results.correct / results.total) * 100)}%</span>
              </div>
              <div className="flex justify-between">
                <span>所要時間:</span>
                <span className="font-bold">{formatTime(results.timeTaken)}</span>
              </div>
              <div className="flex justify-between">
                <span>判定:</span>
                <span className={`font-bold ${
                  results.passed ? 'text-green-600' : 'text-red-600'
                }`}>
                  {results.passed ? '合格' : '不合格'}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={resetExam}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 mb-6"
          >
            もう一度挑戦する
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold mb-4">詳細結果</h3>
          <div className="space-y-4">
            {results.details.map((result, index) => (
              <div key={index} className={`border rounded-lg p-4 ${
                result.correct ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
              }`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium">問題 {index + 1}</p>
                    <p className="text-gray-700 mt-1">{result.question.question}</p>
                    <p className="mt-2">
                      <span className="font-medium">あなたの答え:</span> {result.userAnswer || '無回答'}
                    </p>
                    {!result.correct && (
                      <p className="text-green-700 mt-1">
                        <span className="font-medium">正解:</span> {result.question.correct}
                      </p>
                    )}
                  </div>
                  <div className="ml-4">
                    {result.correct ? (
                      <CheckCircle className="text-green-500" size={24} />
                    ) : (
                      <XCircle className="text-red-500" size={24} />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const currentQ = questions[currentQuestion]
  if (!currentQ) return null

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">漢検3級 模擬試験</h2>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-orange-600">
              <Clock size={20} />
              <span className="font-mono text-lg">{formatTime(timeLeft)}</span>
            </div>
            <div className="text-gray-600">
              {currentQuestion + 1} / {questions.length}
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <p className="text-lg mb-4">{currentQ.question}</p>
          
          {currentQ.type === 'writing' ? (
            <div>
              {currentQ.meaning && (
                <p className="text-gray-600 mb-4">意味: {currentQ.meaning}</p>
              )}
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-xl focus:ring-2 focus:ring-indigo-500"
                placeholder="漢字を入力してください"
              />
            </div>
          ) : (
            <div className="space-y-3">
              {currentQ.options.map((option, index) => (
                <label key={index} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="answer"
                    value={option}
                    checked={selectedAnswer === option}
                    onChange={(e) => setSelectedAnswer(e.target.value)}
                    className="text-indigo-600"
                  />
                  <span className="text-lg">{option}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-between">
          <button
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            前の問題
          </button>
          
          <button
            onClick={submitAnswer}
            disabled={currentQ.type === 'writing' ? !userInput.trim() : !selectedAnswer}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentQuestion === questions.length - 1 ? '試験終了' : '次の問題'}
          </button>
        </div>

        <div className="mt-6 bg-gray-100 rounded-lg p-4">
          <div className="flex flex-wrap gap-2">
            {questions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                className={`w-8 h-8 rounded ${
                  index === currentQuestion
                    ? 'bg-indigo-600 text-white'
                    : answers[index]
                    ? 'bg-green-200 text-green-800'
                    : 'bg-gray-300 text-gray-600'
                } hover:opacity-80`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExamPage