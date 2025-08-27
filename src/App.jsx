import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import StudyPage from './pages/StudyPage'
import ExamPage from './pages/ExamPage'
import ProgressPage from './pages/ProgressPage'
import { ProgressProvider } from './context/ProgressContext'

function App() {
  return (
    <ProgressProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/study" element={<StudyPage />} />
          <Route path="/exam" element={<ExamPage />} />
          <Route path="/progress" element={<ProgressPage />} />
        </Routes>
      </Layout>
    </ProgressProvider>
  )
}

export default App