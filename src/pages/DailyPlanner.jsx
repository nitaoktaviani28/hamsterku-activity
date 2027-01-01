import { useState } from 'react'
import { Plus, Edit3, Trash2, CheckCircle2, Circle, ChevronLeft, ChevronRight, StickyNote } from 'lucide-react'
import { HamsterHappy, HamsterSad, HamsterCelebrate } from '../components/Hamster'
import { format, addDays, subDays } from 'date-fns'
import { id as idLocale } from 'date-fns/locale'
import Modal from '../components/Modal'
import ProgressRing from '../components/ProgressRing'

const categories = ['Personal', 'Kerja', 'Belajar', 'Komunitas', 'Kesehatan', 'Lainnya']
const priorities = ['Tinggi', 'Sedang', 'Rendah']

export default function DailyPlanner({ data, addTask, updateTask, deleteTask, update }) {
  const [date, setDate] = useState(new Date())
  const [showAdd, setShowAdd] = useState(false)
  const [editTask, setEditTask] = useState(null)
  const [showNotes, setShowNotes] = useState(false)
  const dateStr = format(date, 'yyyy-MM-dd')
  const dayTasks = data.tasks.filter(t => t.dueDate === dateStr)
  const personal = dayTasks.filter(t => t.category === 'Personal' || t.category === 'Kesehatan')
  const professional = dayTasks.filter(t => t.category !== 'Personal' && t.category !== 'Kesehatan')
  const completed = dayTasks.filter(t => t.completed).length
  const percent = dayTasks.length ? Math.round((completed / dayTasks.length) * 100) : 0

  const notesKey = `daily_notes_${dateStr}`
  const dayNotes = data.weeklyReviews?.[notesKey] || ''

  function TaskForm({ initial, onSave, onClose }) {
    const [form, setForm] = useState(initial || { title: '', description: '', category: 'Personal', priority: 'Sedang', dueDate: dateStr, dueTime: '', completed: false })
    return (
      <Modal title={initial ? 'Edit Tugas' : 'Tambah Tugas'} onClose={onClose}>
        <div className="space-y-3">
          <input placeholder="Judul tugas" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          <textarea placeholder="Deskripsi (opsional)" rows={2} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
              {categories.map(c => <option key={c}>{c}</option>)}
            </select>
            <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
              {priorities.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} />
            <input type="time" value={form.dueTime} onChange={e => setForm({ ...form, dueTime: e.target.value })} />
          </div>
          <button className="btn-primary w-full" onClick={() => { if (form.title) { onSave(form); onClose() } }}>
            {initial ? 'Simpan Perubahan' : 'Tambah Tugas'}
          </button>
        </div>
      </Modal>
    )
  }

  function TaskItem({ task }) {
    const prioColor = task.priority === 'Tinggi' ? '#ef4444' : task.priority === 'Sedang' ? '#f59e0b' : '#22c55e'
    return (
      <div className="flex items-start gap-3 p-3 rounded-lg group" style={{ background: 'var(--bg-tertiary)' }}>
        <button className="mt-0.5" onClick={() => updateTask(task.id, { completed: !task.completed })}>
          {task.completed ? <CheckCircle2 size={18} style={{ color: 'var(--success)' }} /> : <Circle size={18} style={{ color: 'var(--text-tertiary)' }} />}
        </button>
        <div className="flex-1 min-w-0">
          <div className={`text-sm font-medium ${task.completed ? 'line-through' : ''}`} style={{ color: task.completed ? 'var(--text-tertiary)' : 'var(--text-primary)' }}>{task.title}</div>
          {task.description && <div className="text-xs mt-0.5" style={{ color: 'var(--text-tertiary)' }}>{task.description}</div>}
          <div className="flex items-center gap-2 mt-1.5">
            <span className="text-[10px] px-1.5 py-0.5 rounded-full" style={{ background: prioColor + '20', color: prioColor }}>{task.priority}</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full" style={{ background: 'var(--border)', color: 'var(--text-tertiary)' }}>{task.category}</span>
            {task.dueTime && <span className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>{task.dueTime}</span>}
          </div>
        </div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => setEditTask(task)} className="p-1 rounded" style={{ color: 'var(--text-tertiary)' }}><Edit3 size={14} /></button>
          <button onClick={() => deleteTask(task.id)} className="p-1 rounded" style={{ color: 'var(--danger, #ef4444)' }}><Trash2 size={14} /></button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Rencana Harian</h2>
          <div className="flex items-center gap-3 mt-2">
            <button onClick={() => setDate(subDays(date, 1))} className="p-1 rounded" style={{ color: 'var(--text-tertiary)' }}><ChevronLeft size={18} /></button>
            <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              {format(date, 'EEEE, d MMMM yyyy', { locale: idLocale })}
            </span>
            <button onClick={() => setDate(addDays(date, 1))} className="p-1 rounded" style={{ color: 'var(--text-tertiary)' }}><ChevronRight size={18} /></button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ProgressRing percent={percent} size={48} stroke={5} />
          <div className="text-right">
            <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{percent}%</div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{completed}/{dayTasks.length} selesai</div>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <button onClick={() => setShowAdd(true)} className="btn-primary flex items-center gap-1.5">
          <Plus size={15} /> Tambah Tugas
        </button>
        <button onClick={() => setShowNotes(true)} className="btn-secondary flex items-center gap-1.5">
          <StickyNote size={15} /> Catatan
        </button>
      </div>

      {professional.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-tertiary)' }}>Profesional</h3>
          <div className="space-y-2">{professional.map(t => <TaskItem key={t.id} task={t} />)}</div>
        </div>
      )}

      {personal.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-tertiary)' }}>Personal</h3>
          <div className="space-y-2">{personal.map(t => <TaskItem key={t.id} task={t} />)}</div>
        </div>
      )}

      {dayTasks.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto w-fit mb-3"><HamsterHappy size={80} /></div>
          <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Belum ada tugas untuk hari ini</p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-tertiary)' }}>Yuk mulai rencanakan harimu!</p>
          <button onClick={() => setShowAdd(true)} className="btn-primary mt-4 text-sm">Tambah Tugas Pertama</button>
        </div>
      )}

      {dayTasks.length > 0 && percent === 100 && (
        <div className="card text-center" style={{ background: 'linear-gradient(135deg, var(--accent-soft), var(--bg-secondary))' }}>
          <div className="mx-auto w-fit mb-2"><HamsterCelebrate size={64} /></div>
          <p className="text-sm font-semibold" style={{ color: 'var(--accent)' }}>Semua tugas selesai! Kerja bagus!</p>
        </div>
      )}

      {showAdd && <TaskForm onSave={addTask} onClose={() => setShowAdd(false)} />}
      {editTask && <TaskForm initial={editTask} onSave={(f) => updateTask(editTask.id, f)} onClose={() => setEditTask(null)} />}
      {showNotes && (
        <Modal title="Catatan & Refleksi Harian" onClose={() => setShowNotes(false)}>
          <textarea rows={6} placeholder="Tulis catatan atau refleksi hari ini..."
            value={dayNotes}
            onChange={e => update(prev => ({ ...prev, weeklyReviews: { ...prev.weeklyReviews, [notesKey]: e.target.value } }))} />
          <button className="btn-primary w-full mt-3" onClick={() => setShowNotes(false)}>Simpan</button>
        </Modal>
      )}
    </div>
  )
}
