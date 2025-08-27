import { Link } from 'react-router-dom'
import { Book, GraduationCap, TrendingUp, Target, Star, Award } from 'lucide-react'
import { useProgress } from '../context/ProgressContext'

function HomePage() {
  const { studiedKanji, examScores, dailyStreak } = useProgress()
  const totalKanji = 284
  const progress = Math.round((studiedKanji.length / totalKanji) * 100)
  const latestScore = examScores.length > 0 ? examScores[examScores.length - 1].score : 0

  const features = [
    {
      icon: Book,
      title: '漢字学習',
      description: '漢検3級の漢字を効率的に学習',
      path: '/study',
      color: 'bg-blue-500'
    },
    {
      icon: GraduationCap,
      title: '模擬試験',
      description: '本番同様の形式で練習',
      path: '/exam',
      color: 'bg-green-500'
    },
    {
      icon: TrendingUp,
      title: '進捗確認',
      description: '学習の進捗を見える化',
      path: '/progress',
      color: 'bg-purple-500'
    }
  ]

  return (
    <div className="space-y-8">
      <div className="text-center py-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          漢検3級に一発合格しよう！
        </h2>
        <p className="text-lg text-gray-600">
          中学2年生向けの効率的な学習アプリ
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">学習進捗</span>
            <Target className="text-indigo-500" size={24} />
          </div>
          <div className="text-3xl font-bold text-indigo-600">{progress}%</div>
          <div className="text-sm text-gray-500">
            {studiedKanji.length} / {totalKanji} 漢字
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">最新スコア</span>
            <Star className="text-yellow-500" size={24} />
          </div>
          <div className="text-3xl font-bold text-yellow-600">{latestScore}点</div>
          <div className="text-sm text-gray-500">200点満点</div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">連続学習</span>
            <Award className="text-green-500" size={24} />
          </div>
          <div className="text-3xl font-bold text-green-600">{dailyStreak.count}日</div>
          <div className="text-sm text-gray-500">連続記録</div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon
          return (
            <Link
              key={feature.path}
              to={feature.path}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                <Icon className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </Link>
          )
        })}
      </div>

      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg p-8 text-white">
        <h3 className="text-2xl font-bold mb-4">学習のポイント</h3>
        <ul className="space-y-2">
          <li className="flex items-start">
            <span className="mr-2">✓</span>
            <span>毎日10分から20分の学習で着実に力がつきます</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">✓</span>
            <span>読み・書き・意味をセットで覚えると効果的</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">✓</span>
            <span>模擬試験で弱点を把握し、重点的に復習</span>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default HomePage