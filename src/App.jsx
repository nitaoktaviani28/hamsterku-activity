import { useState, useEffect } from 'react'
import { useStore } from './store/useStore'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import DailyPlanner from './pages/DailyPlanner'
import WeeklyPlanner from './pages/WeeklyPlanner'
import MonthlyPlanner from './pages/MonthlyPlanner'
import Goals from './pages/Goals'
import Habits from './pages/Habits'
import Financial from './pages/Financial'
import Career from './pages/Career'
import Community from './pages/Community'
import Opportunities from './pages/Opportunities'
import Academic from './pages/Academic'
import SelfCare from './pages/SelfCare'
import Modal from './components/Modal'
import { format } from 'date-fns'

function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('hamsterku_session')) } catch { return null }
  })
  const [page, setPage] = useState('dashboard')
  const [dark, setDark] = useState(() => localStorage.getItem('hamsterku_dark') === 'true')
  const [quickAdd, setQuickAdd] = useState(false)
  const store = useStore()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('hamsterku_dark', dark)
  }, [dark])

  function handleLogout() {
    localStorage.removeItem('hamsterku_session')
    setUser(null)
  }

  if (!user) {
    return <Login onLogin={setUser} />
  }

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <Dashboard data={store.data} setPage={setPage} onQuickAdd={() => setQuickAdd(true)} userName={user.name} />
      case 'daily': return <DailyPlanner data={store.data} addTask={store.addTask} updateTask={store.updateTask} deleteTask={store.deleteTask} update={store.update} />
      case 'weekly': return <WeeklyPlanner data={store.data} addTask={store.addTask} updateTask={store.updateTask} deleteTask={store.deleteTask} update={store.update} />
      case 'monthly': return <MonthlyPlanner data={store.data} addTask={store.addTask} updateTask={store.updateTask} deleteTask={store.deleteTask} update={store.update} />
      case 'goals': return <Goals data={store.data} update={store.update} />
      case 'habits': return <Habits data={store.data} toggleHabit={store.toggleHabit} />
      case 'financial': return <Financial data={store.data} update={store.update} />
      case 'career': return <Career data={store.data} update={store.update} />
      case 'community': return <Community data={store.data} update={store.update} />
      case 'opportunities': return <Opportunities data={store.data} update={store.update} />
      case 'academic': return <Academic data={store.data} update={store.update} />
      case 'selfcare': return <SelfCare data={store.data} update={store.update} />
      default: return <Dashboard data={store.data} setPage={setPage} onQuickAdd={() => setQuickAdd(true)} userName={user.name} />
    }
  }

  return (
    <Layout page={page} setPage={setPage} dark={dark} setDark={setDark} onExport={store.exportData} onImport={store.importData} user={user} onLogout={handleLogout}>
      {renderPage()}
      {quickAdd && (
        <Modal title="Tambah Tugas Cepat" onClose={() => setQuickAdd(false)}>
          <QuickAdd onSave={t => { store.addTask(t); setQuickAdd(false) }} />
        </Modal>
      )}
    </Layout>
  )
}

function QuickAdd({ onSave }) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Kerja')
  const [priority, setPriority] = useState('Sedang')
  const [dueDate, setDueDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  return (
    <div className="space-y-3">
      <input placeholder="Apa yang perlu dilakukan?" value={title} onChange={e => setTitle(e.target.value)} autoFocus />
      <div className="grid grid-cols-2 gap-3">
        <select value={category} onChange={e => setCategory(e.target.value)}>
          {['Personal', 'Kerja', 'Belajar', 'Komunitas', 'Kesehatan', 'Lainnya'].map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={priority} onChange={e => setPriority(e.target.value)}>
          {['Tinggi', 'Sedang', 'Rendah'].map(p => <option key={p}>{p}</option>)}
        </select>
      </div>
      <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
      <button className="btn-primary w-full" onClick={() => { if (title) onSave({ title, category, priority, dueDate, completed: false }) }}>
        Tambah Tugas
      </button>
    </div>
  )
}

export default App
