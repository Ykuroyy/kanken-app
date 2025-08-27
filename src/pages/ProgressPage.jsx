import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { Trophy, Target, TrendingUp, Calendar, Award, Star, Flame } from 'lucide-react'
import { useProgress } from '../context/ProgressContext'

function ProgressPage() {
  const { studiedKanji, examScores, dailyStreak } = useProgress()
  const totalKanji = 284

  const progressData = useMemo(() => {
    const progress = Math.round((studiedKanji.length / totalKanji) * 100)
    const averageScore = examScores.length > 0 
      ? Math.round(examScores.reduce((sum, exam) => sum + exam.score, 0) / examScores.length)
      : 0
    const latestScore = examScores.length > 0 ? examScores[examScores.length - 1].score : 0
    const passedExams = examScores.filter(exam => exam.passed).length
    
    return {
      progress,
      averageScore,
      latestScore,
      passedExams,
      totalExams: examScores.length
    }
  }, [studiedKanji, examScores])

  const chartData = useMemo(() => {
    if (examScores.length === 0) return []
    
    return examScores.map((exam, index) => ({
      exam: `第${index + 1}回`,
      score: exam.score,
      passed: exam.passed
    }))
  }, [examScores])

  const weeklyProgress = useMemo(() => {
    const days = ['日', '月', '火', '水', '木', '金', '土']
    const today = new Date()
    const weekData = []
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dayName = days[date.getDay()]
      
      weekData.push({
        day: dayName,
        studied: Math.floor(Math.random() * 15) + 5
      })
    }
    
    return weekData
  }, [])

  const achievements = [
    {
      icon: Trophy,
      title: '初回合格',
      description: '初めて模擬試験に合格しました',
      unlocked: progressData.passedExams > 0,
      color: 'bg-yellow-500'
    },
    {
      icon: Target,
      title: '25%達成',
      description: '全漢字の25%を学習しました',
      unlocked: progressData.progress >= 25,
      color: 'bg-blue-500'
    },
    {
      icon: TrendingUp,
      title: '平均120点',
      description: '模擬試験の平均点が120点を超えました',
      unlocked: progressData.averageScore >= 120,
      color: 'bg-green-500'
    },
    {
      icon: Calendar,
      title: '7日連続',
      description: '7日連続で学習しました',
      unlocked: dailyStreak.count >= 7,
      color: 'bg-purple-500'
    },
    {
      icon: Award,
      title: '50%達成',
      description: '全漢字の50%を学習しました',
      unlocked: progressData.progress >= 50,
      color: 'bg-orange-500'
    },
    {
      icon: Star,
      title: '満点達成',
      description: '模擬試験で200点を取りました',
      unlocked: examScores.some(exam => exam.score === 200),
      color: 'bg-pink-500'
    },
    {
      icon: Flame,
      title: '30日連続',
      description: '30日連続で学習しました',
      unlocked: dailyStreak.count >= 30,
      color: 'bg-red-500'
    }
  ]

  const getGradeFromScore = (score) => {
    if (score >= 180) return 'S'
    if (score >= 160) return 'A'
    if (score >= 140) return 'B'
    if (score >= 120) return 'C'
    return 'D'
  }

  const getAdvice = () => {
    if (progressData.progress < 25) {
      return {
        title: 'まずは基本から',
        content: '毎日少しずつでも学習を続けましょう。読み・意味・書きをセットで覚えると効果的です。',
        color: 'bg-blue-50 border-blue-200 text-blue-800'
      }
    } else if (progressData.progress < 50) {
      return {
        title: '順調な進歩です',
        content: '模擬試験にも挑戦してみましょう。弱点を把握して重点的に復習することが大切です。',
        color: 'bg-green-50 border-green-200 text-green-800'
      }
    } else if (progressData.progress < 75) {
      return {
        title: '合格まであと一歩',
        content: '定期的に模擬試験を受けて実戦慣れしましょう。時間配分も意識して練習してください。',
        color: 'bg-orange-50 border-orange-200 text-orange-800'
      }
    } else {
      return {
        title: '合格圏内です',
        content: '最後の仕上げとして、苦手な漢字を重点的に復習しましょう。自信を持って本番に臨めます。',
        color: 'bg-purple-50 border-purple-200 text-purple-800'
      }
    }
  }

  const advice = getAdvice()

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <h2 className="text-3xl font-bold text-gray-800">進捗状況</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">学習進捗</span>
            <Target className="text-indigo-500" size={24} />
          </div>
          <div className="text-3xl font-bold text-indigo-600">{progressData.progress}%</div>
          <div className="text-sm text-gray-500">
            {studiedKanji.length} / {totalKanji} 漢字
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div 
              className="bg-indigo-600 h-2 rounded-full"
              style={{ width: `${progressData.progress}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">平均点数</span>
            <TrendingUp className="text-green-500" size={24} />
          </div>
          <div className="text-3xl font-bold text-green-600">
            {progressData.averageScore}点
          </div>
          <div className="text-sm text-gray-500">
            グレード: {getGradeFromScore(progressData.averageScore)}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">合格率</span>
            <Trophy className="text-yellow-500" size={24} />
          </div>
          <div className="text-3xl font-bold text-yellow-600">
            {progressData.totalExams > 0 
              ? Math.round((progressData.passedExams / progressData.totalExams) * 100)
              : 0
            }%
          </div>
          <div className="text-sm text-gray-500">
            {progressData.passedExams} / {progressData.totalExams} 回
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">連続学習</span>
            <Flame className="text-red-500" size={24} />
          </div>
          <div className="text-3xl font-bold text-red-600">{dailyStreak.count}日</div>
          <div className="text-sm text-gray-500">現在の記録</div>
        </div>
      </div>

      <div className={`rounded-lg border p-6 ${advice.color}`}>
        <h3 className="font-bold text-lg mb-2">{advice.title}</h3>
        <p>{advice.content}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold mb-4">模擬試験結果の推移</h3>
          {chartData.length > 0 ? (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="exam" />
                  <YAxis domain={[0, 200]} />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#4f46e5" 
                    strokeWidth={2}
                    dot={{ fill: '#4f46e5', strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey={120} 
                    stroke="#ef4444" 
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">
              まだ模擬試験を受けていません
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold mb-4">週間学習状況</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyProgress}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="studied" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold mb-6">あなたの達成状況</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <div
                key={index}
                className={`rounded-lg p-4 border-2 transition-all ${
                  achievement.unlocked
                    ? 'border-green-200 bg-white shadow-md'
                    : 'border-gray-200 bg-gray-50 opacity-60'
                }`}
              >
                <div className="flex items-center space-x-3 mb-2">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    achievement.unlocked ? achievement.color : 'bg-gray-400'
                  }`}>
                    <Icon className="text-white" size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800">{achievement.title}</h4>
                  </div>
                  {achievement.unlocked && (
                    <div className="text-green-500">
                      ✓
                    </div>
                  )}
                </div>
                <p className="text-sm text-gray-600">{achievement.description}</p>
              </div>
            )
          })}
        </div>
      </div>

      {examScores.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold mb-4">最近の模擬試験結果</h3>
          <div className="overflow-x-auto">
            <table className="w-full table-auto">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">日時</th>
                  <th className="text-left py-2">点数</th>
                  <th className="text-left py-2">正答率</th>
                  <th className="text-left py-2">結果</th>
                  <th className="text-left py-2">グレード</th>
                </tr>
              </thead>
              <tbody>
                {examScores.slice(-10).reverse().map((exam, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-2">
                      {new Date(exam.date).toLocaleDateString('ja-JP')}
                    </td>
                    <td className="py-2 font-bold">{exam.score}点</td>
                    <td className="py-2">
                      {Math.round((exam.correct / exam.total) * 100)}%
                    </td>
                    <td className="py-2">
                      <span className={`px-2 py-1 rounded text-sm ${
                        exam.passed 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {exam.passed ? '合格' : '不合格'}
                      </span>
                    </td>
                    <td className="py-2 font-bold">
                      {getGradeFromScore(exam.score)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProgressPage