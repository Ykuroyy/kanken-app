import { Link, useLocation } from 'react-router-dom'
import { Book, GraduationCap, TrendingUp, Home } from 'lucide-react'

function Layout({ children }) {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'ホーム', icon: Home },
    { path: '/study', label: '学習', icon: Book },
    { path: '/exam', label: '模擬試験', icon: GraduationCap },
    { path: '/progress', label: '進捗', icon: TrendingUp },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-indigo-600">
            漢検3級マスター
          </h1>
        </div>
      </header>

      <nav className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4">
          <ul className="flex space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center space-x-2 py-3 border-b-2 transition-colors ${
                      isActive
                        ? 'border-indigo-600 text-indigo-600'
                        : 'border-transparent text-gray-600 hover:text-indigo-600'
                    }`}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  )
}

export default Layout