import { useState } from 'react'
import { Plus, ChevronLeft, ChevronRight, CheckCircle2, Circle, ArrowRight, Edit3, Trash2, FileText } from 'lucide-react'
import { format, startOfWeek, endOfWeek, addWeeks, subWeeks, eachDayOfInterval, isSameDay, parseISO } from 'date-fns'
import { id as idLocale } from 'date-fns/locale'
import Modal from '../components/Modal'
import ProgressRing from '../components/ProgressRing'

const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']

export default function WeeklyPlanner({ data, addTask, updateTask, deleteTask, update }) {
  const [weekStart, setWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }))
  const [showAdd, setShowAdd] = useState(null)
  const [showReview, setShowReview] = useState(false)
  const [editPriorities, setEditPriorities] = useState(false)

  const weekEnd = endOfWeek(weekStart, { weekStartsOn: 1 })
  const days = eachDayOfInterval({ start: weekStart, end: weekEnd })
  const weekKey = format(weekStart, 'yyyy-MM-dd')

  const weeklyPlan = data.weeklyPlans?.[weekKey] || { priorities: [], notes: '' }
  const review = data.weeklyReviews?.[weekKey] || { accomplished: '', failed: '', why: '', improve: '', nextPriorities: '' }

  const weekTasks = data.tasks.filter(t => {
    if (!t.dueDate) return false
    const d = parseISO(t.dueDate)
    return d >= weekStart && d <= weekEnd
  })
  const completedWeek = weekTasks.filter(t => t.completed).length
  const weekPercent = weekTasks.length ? Math.round((completedWeek / weekTasks.length) * 100) : 0

  function savePriorities(priorities) {
    update(prev => ({ ...prev, weeklyPlans: { ...prev.weeklyPlans, [weekKey]: { ...weeklyPlan, priorities } } }))
  }

  function saveReview(field, value) {
    update(prev => ({ ...prev, weeklyReviews: { ...prev.weeklyReviews, [weekKey]: { ...review, [field]: value } } }))
  }

  function carryOver() {
    const unfinished = weekTasks.filter(t => !t.completed)
    const nextMonday = addWeeks(weekStart, 1)
    unfinished.forEach(t => {
      updateTask(t.id, { dueDate: format(nextMonday, 'yyyy-MM-dd') })
    })
  }

  function PriorityEditor() {
    const [items, setItems] = useState(weeklyPlan.priorities.length ? weeklyPlan.priorities : ['', '', ''])
    return (
      <Modal title="Prioritas Minggu Ini" onClose={() => setEditPriorities(false)}>
        <div className="space-y-2">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-sm font-medium w-6" style={{ color: 'var(--accent)' }}>{i + 1}.</span>
              <input value={item} placeholder={`Prioritas ${i + 1}`}
                onChange={e => { const n = [...items]; n[i] = e.target.value; setItems(n) }} />
            </div>
          ))}
          <div className="flex gap-2 mt-3">
            <button className="btn-secondary text-xs" onClick={() => setItems([...items, ''])}>+ Tambah</button>
            <button className="btn-primary flex-1" onClick={() => { savePriorities(items.filter(Boolean)); setEditPriorities(false) }}>Simpan</button>
          </div>
        </div>
      </Modal>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Rencana Mingguan</h2>
          <div className="flex items-center gap-3 mt-2">
            <button onClick={() => setWeekStart(subWeeks(weekStart, 1))} className="p-1"><ChevronLeft size={18} style={{ color: 'var(--text-tertiary)' }} /></button>
            <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              {format(weekStart, 'd MMM', { locale: idLocale })} - {format(weekEnd, 'd MMM yyyy', { locale: idLocale })}
            </span>
            <button onClick={() => setWeekStart(addWeeks(weekStart, 1))} className="p-1"><ChevronRight size={18} style={{ color: 'var(--text-tertiary)' }} /></button>
          </div>
        </div>
        <ProgressRing percent={weekPercent} size={56} stroke={5} />
      </div>

      {/* Weekly Priorities */}
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Prioritas Minggu Ini</h3>
          <button onClick={() => setEditPriorities(true)} className="text-xs" style={{ color: 'var(--accent)' }}>Edit</button>
        </div>
        {weeklyPlan.priorities.length ? (
          <div className="space-y-1.5">
            {weeklyPlan.priorities.map((p, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <span className="font-semibold" style={{ color: 'var(--accent)' }}>{i + 1}.</span>
                <span style={{ color: 'var(--text-primary)' }}>{p}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Belum ada prioritas - klik Edit untuk menambah</p>
        )}
      </div>

      {/* Days */}
      <div className="grid gap-3">
        {days.map(day => {
          const dayStr = format(day, 'yyyy-MM-dd')
          const dayTasks = data.tasks.filter(t => t.dueDate === dayStr)
          const isToday = isSameDay(day, new Date())
          return (
            <div key={dayStr} className="card" style={isToday ? { borderColor: 'var(--accent)', borderWidth: '2px' } : {}}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold" style={{ color: isToday ? 'var(--accent)' : 'var(--text-primary)' }}>
                    {format(day, 'EEEE', { locale: idLocale })}
                  </span>
                  <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{format(day, 'd MMM')}</span>
                  {isToday && <span className="text-[10px] px-1.5 py-0.5 rounded-full" style={{ background: 'var(--accent)', color: 'white' }}>Hari ini</span>}
                </div>
                <button onClick={() => setShowAdd(dayStr)} className="p-1 rounded hover:opacity-70" style={{ color: 'var(--accent)' }}>
                  <Plus size={16} />
                </button>
              </div>
              {dayTasks.length === 0 ? (
                <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Belum ada tugas</p>
              ) : (
                <div className="space-y-1.5">
                  {dayTasks.map(t => (
                    <div key={t.id} className="flex items-center gap-2 group">
                      <button onClick={() => updateTask(t.id, { completed: !t.completed })}>
                        {t.completed ? <CheckCircle2 size={15} style={{ color: 'var(--success)' }} /> : <Circle size={15} style={{ color: 'var(--text-tertiary)' }} />}
                      </button>
                      <span className={`text-sm flex-1 ${t.completed ? 'line-through' : ''}`} style={{ color: t.completed ? 'var(--text-tertiary)' : 'var(--text-primary)' }}>{t.title}</span>
                      <button onClick={() => deleteTask(t.id)} className="opacity-0 group-hover:opacity-100" style={{ color: 'var(--text-tertiary)' }}><Trash2 size={13} /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Actions */}
      <div className="flex gap-2 flex-wrap">
        <button onClick={() => setShowReview(true)} className="btn-secondary text-sm flex items-center gap-1.5"><FileText size={14} /> Review Mingguan</button>
        <button onClick={carryOver} className="btn-secondary text-sm flex items-center gap-1.5">
          <ArrowRight size={14} /> Pindahkan Tugas Belum Selesai
        </button>
      </div>

      {/* Weekly Review */}
      {showReview && (
        <Modal title="Review Mingguan" onClose={() => setShowReview(false)} wide>
          <div className="space-y-4">
            {[
              ['accomplished', 'Apa yang berhasil dicapai minggu ini?'],
              ['failed', 'Apa yang gagal diselesaikan?'],
              ['why', 'Kenapa gagal?'],
              ['improve', 'Apa yang harus diperbaiki minggu depan?'],
              ['nextPriorities', 'Prioritas minggu depan?'],
            ].map(([key, label]) => (
              <div key={key}>
                <label className="text-sm font-medium mb-1 block" style={{ color: 'var(--text-secondary)' }}>{label}</label>
                <textarea rows={2} value={review[key] || ''} onChange={e => saveReview(key, e.target.value)} />
              </div>
            ))}
            <button className="btn-primary w-full" onClick={() => setShowReview(false)}>Simpan Review</button>
          </div>
        </Modal>
      )}

      {showAdd && (
        <Modal title={`Tambah Tugas`} onClose={() => setShowAdd(null)}>
          <QuickAddForm date={showAdd} onSave={t => { addTask(t); setShowAdd(null) }} />
        </Modal>
      )}

      {editPriorities && <PriorityEditor />}
    </div>
  )
}

function QuickAddForm({ date, onSave }) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('Sedang')
  const [category, setCategory] = useState('Kerja')
  return (
    <div className="space-y-3">
      <input placeholder="Judul tugas" value={title} onChange={e => setTitle(e.target.value)} autoFocus />
      <div className="grid grid-cols-2 gap-3">
        <select value={category} onChange={e => setCategory(e.target.value)}>
          {['Personal', 'Kerja', 'Belajar', 'Komunitas', 'Kesehatan', 'Lainnya'].map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={priority} onChange={e => setPriority(e.target.value)}>
          {['Tinggi', 'Sedang', 'Rendah'].map(p => <option key={p}>{p}</option>)}
        </select>
      </div>
      <button className="btn-primary w-full" onClick={() => { if (title) onSave({ title, priority, category, dueDate: date, completed: false }) }}>
        Tambah
      </button>
    </div>
  )
}
