import { useState } from 'react'
import { ChevronLeft, ChevronRight, Plus, CheckCircle2, Circle, Edit3, Trash2, FileText } from 'lucide-react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, addMonths, subMonths, isSameDay, parseISO, isSameMonth } from 'date-fns'
import { id as idLocale } from 'date-fns/locale'
import Modal from '../components/Modal'
import ProgressRing from '../components/ProgressRing'
import { uid } from '../store/useStore'

export default function MonthlyPlanner({ data, addTask, updateTask, deleteTask, update }) {
  const [month, setMonth] = useState(new Date())
  const [showGoals, setShowGoals] = useState(false)
  const [showReview, setShowReview] = useState(false)
  const [selectedDay, setSelectedDay] = useState(null)

  const monthKey = format(month, 'yyyy-MM')
  const monthStart = startOfMonth(month)
  const monthEnd = endOfMonth(month)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })
  const startDay = getDay(monthStart)

  const monthGoals = data.monthlyGoals?.[monthKey] || { goals: [], milestones: [] }
  const monthReview = data.monthlyReviews?.[monthKey] || { achievements: '', unfinished: '', reflection: '' }

  const monthTasks = data.tasks.filter(t => t.dueDate && isSameMonth(parseISO(t.dueDate), month))
  const completedMonth = monthTasks.filter(t => t.completed).length
  const monthPercent = monthTasks.length ? Math.round((completedMonth / monthTasks.length) * 100) : 0

  const todayHabits = data.habits.filter(h => h.type === 'daily')
  const habitDays = days.map(d => {
    const ds = format(d, 'yyyy-MM-dd')
    const done = todayHabits.filter(h => data.habitLog[`${h.id}_${ds}`]).length
    return { date: d, percent: todayHabits.length ? done / todayHabits.length : 0 }
  })

  function saveGoals(goals) {
    update(prev => ({ ...prev, monthlyGoals: { ...prev.monthlyGoals, [monthKey]: { ...monthGoals, goals } } }))
  }

  function saveReview(field, value) {
    update(prev => ({ ...prev, monthlyReviews: { ...prev.monthlyReviews, [monthKey]: { ...monthReview, [field]: value } } }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Rencana Bulanan</h2>
          <div className="flex items-center gap-3 mt-2">
            <button onClick={() => setMonth(subMonths(month, 1))}><ChevronLeft size={18} style={{ color: 'var(--text-tertiary)' }} /></button>
            <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              {format(month, 'MMMM yyyy', { locale: idLocale })}
            </span>
            <button onClick={() => setMonth(addMonths(month, 1))}><ChevronRight size={18} style={{ color: 'var(--text-tertiary)' }} /></button>
          </div>
        </div>
        <ProgressRing percent={monthPercent} size={56} stroke={5} color="var(--info)" />
      </div>

      <div className="flex gap-2 flex-wrap">
        <button onClick={() => setShowGoals(true)} className="btn-primary flex items-center gap-1.5 text-sm"><Plus size={14} /> Target Bulan Ini</button>
        <button onClick={() => setShowReview(true)} className="btn-secondary text-sm flex items-center gap-1.5"><FileText size={14} /> Review Bulanan</button>
      </div>

      {/* Monthly Goals */}
      {monthGoals.goals.length > 0 && (
        <div className="card">
          <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Target Bulan Ini</h3>
          <div className="space-y-2">
            {monthGoals.goals.map((g, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <span style={{ color: 'var(--accent)' }}>•</span>
                <span style={{ color: 'var(--text-primary)' }}>{g}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Calendar */}
      <div className="card">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map(d => (
            <div key={d} className="text-center text-[10px] font-medium py-1" style={{ color: 'var(--text-tertiary)' }}>{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: (startDay + 6) % 7 }).map((_, i) => <div key={'e' + i} />)}
          {days.map(day => {
            const ds = format(day, 'yyyy-MM-dd')
            const dayTasks = data.tasks.filter(t => t.dueDate === ds)
            const isToday = isSameDay(day, new Date())
            const hd = habitDays.find(h => isSameDay(h.date, day))
            const habitColor = hd && hd.percent > 0.7 ? 'var(--success)' : hd && hd.percent > 0.3 ? 'var(--warning)' : 'transparent'
            return (
              <button key={ds} onClick={() => setSelectedDay(ds)}
                className="aspect-square rounded-lg flex flex-col items-center justify-center relative text-xs transition-colors"
                style={{
                  background: isToday ? 'var(--accent)' : selectedDay === ds ? 'var(--bg-tertiary)' : 'transparent',
                  color: isToday ? 'white' : 'var(--text-primary)',
                }}>
                {day.getDate()}
                {dayTasks.length > 0 && (
                  <div className="absolute bottom-1 w-1 h-1 rounded-full" style={{ background: isToday ? 'white' : 'var(--accent)' }} />
                )}
                {hd && hd.percent > 0 && (
                  <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full" style={{ background: habitColor }} />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Selected Day Tasks */}
      {selectedDay && (
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              Tugas {format(parseISO(selectedDay), 'd MMMM', { locale: idLocale })}
            </h3>
            <button onClick={() => addTask({ title: 'Tugas baru', dueDate: selectedDay, category: 'Kerja', priority: 'Sedang', completed: false })} style={{ color: 'var(--accent)' }}>
              <Plus size={16} />
            </button>
          </div>
          {data.tasks.filter(t => t.dueDate === selectedDay).length === 0 ? (
            <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Belum ada tugas</p>
          ) : (
            <div className="space-y-1.5">
              {data.tasks.filter(t => t.dueDate === selectedDay).map(t => (
                <div key={t.id} className="flex items-center gap-2">
                  <button onClick={() => updateTask(t.id, { completed: !t.completed })}>
                    {t.completed ? <CheckCircle2 size={15} style={{ color: 'var(--success)' }} /> : <Circle size={15} style={{ color: 'var(--text-tertiary)' }} />}
                  </button>
                  <span className={`text-sm flex-1 ${t.completed ? 'line-through' : ''}`} style={{ color: t.completed ? 'var(--text-tertiary)' : 'var(--text-primary)' }}>{t.title}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card text-center">
          <div className="text-2xl font-bold" style={{ color: 'var(--accent)' }}>{monthTasks.length}</div>
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Total Tugas</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold" style={{ color: 'var(--success)' }}>{completedMonth}</div>
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Selesai</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold" style={{ color: 'var(--warning)' }}>{monthTasks.length - completedMonth}</div>
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Belum Selesai</div>
        </div>
      </div>

      {showGoals && <MonthGoalsModal goals={monthGoals.goals} onSave={saveGoals} onClose={() => setShowGoals(false)} />}
      {showReview && (
        <Modal title="Review Bulanan" onClose={() => setShowReview(false)} wide>
          <div className="space-y-4">
            {[['achievements', 'Pencapaian bulan ini'], ['unfinished', 'Yang belum selesai'], ['reflection', 'Refleksi & rencana ke depan']].map(([k, l]) => (
              <div key={k}>
                <label className="text-sm font-medium mb-1 block" style={{ color: 'var(--text-secondary)' }}>{l}</label>
                <textarea rows={3} value={monthReview[k] || ''} onChange={e => saveReview(k, e.target.value)} />
              </div>
            ))}
            <button className="btn-primary w-full" onClick={() => setShowReview(false)}>Simpan</button>
          </div>
        </Modal>
      )}
    </div>
  )
}

function MonthGoalsModal({ goals, onSave, onClose }) {
  const [items, setItems] = useState(goals.length ? goals : [''])
  return (
    <Modal title="Target Bulan Ini" onClose={onClose}>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex gap-2">
            <input value={item} placeholder={`Target ${i + 1}`} onChange={e => { const n = [...items]; n[i] = e.target.value; setItems(n) }} />
            <button onClick={() => setItems(items.filter((_, j) => j !== i))} className="text-xs" style={{ color: 'var(--text-tertiary)' }}>✕</button>
          </div>
        ))}
        <button className="btn-secondary text-xs" onClick={() => setItems([...items, ''])}>+ Tambah</button>
        <button className="btn-primary w-full mt-2" onClick={() => { onSave(items.filter(Boolean)); onClose() }}>Simpan</button>
      </div>
    </Modal>
  )
}
