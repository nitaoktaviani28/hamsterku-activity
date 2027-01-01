import { useState } from 'react'
import { Plus, Edit3, Trash2, ChevronDown, ChevronUp } from 'lucide-react'
import Modal from '../components/Modal'
import ProgressRing from '../components/ProgressRing'
import { uid } from '../store/useStore'

const categories = ['Karir', 'Personal', 'Akademik', 'Komunitas', 'Keuangan', 'Lainnya']
const statuses = ['Belum Mulai', 'Dalam Proses', 'Selesai']
const priorities = ['Tinggi', 'Sedang', 'Rendah']

export default function Goals({ data, update }) {
  const [showAdd, setShowAdd] = useState(false)
  const [editGoal, setEditGoal] = useState(null)
  const [expanded, setExpanded] = useState(null)
  const [filter, setFilter] = useState('Semua')

  const goals = filter === 'Semua' ? data.goals : data.goals.filter(g => g.category === filter)

  function saveGoal(goal) {
    if (goal.id) {
      update(prev => ({ ...prev, goals: prev.goals.map(g => g.id === goal.id ? goal : g) }))
    } else {
      update(prev => ({ ...prev, goals: [...prev.goals, { ...goal, id: 'g' + uid() }] }))
    }
  }

  function deleteGoal(id) {
    update(prev => ({ ...prev, goals: prev.goals.filter(g => g.id !== id) }))
  }

  function GoalForm({ initial, onClose }) {
    const [form, setForm] = useState(initial || {
      title: '', description: '', category: 'Karir', targetDate: '', priority: 'Sedang', progress: 0, status: 'Belum Mulai', milestones: []
    })
    const [newMilestone, setNewMilestone] = useState('')
    return (
      <Modal title={initial?.id ? 'Edit Target' : 'Tambah Target'} onClose={onClose} wide>
        <div className="space-y-3">
          <input placeholder="Judul target" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          <textarea placeholder="Deskripsi" rows={2} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
              {categories.map(c => <option key={c}>{c}</option>)}
            </select>
            <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
              {priorities.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input type="date" value={form.targetDate} onChange={e => setForm({ ...form, targetDate: e.target.value })} />
            <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
              {statuses.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-secondary)' }}>Progres: {form.progress}%</label>
            <input type="range" min={0} max={100} value={form.progress} onChange={e => setForm({ ...form, progress: Number(e.target.value) })}
              className="w-full" style={{ accentColor: 'var(--accent)' }} />
          </div>
          <div>
            <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-secondary)' }}>Milestones</label>
            {form.milestones.map((m, i) => (
              <div key={i} className="flex items-center gap-2 mb-1">
                <button onClick={() => setForm({ ...form, milestones: form.milestones.map((mm, j) => j === i ? { ...mm, done: !mm.done } : mm) })}
                  className="w-4 h-4 rounded border flex items-center justify-center text-[10px]"
                      style={{ background: m.done ? 'var(--success)' : 'transparent', borderColor: m.done ? 'var(--success)' : 'var(--border)', color: 'white' }}>{m.done ? '✓' : ''}</button>
                <span className="text-sm flex-1" style={{ color: 'var(--text-primary)' }}>{m.title}</span>
                <button onClick={() => setForm({ ...form, milestones: form.milestones.filter((_, j) => j !== i) })} className="text-xs" style={{ color: 'var(--text-tertiary)' }}>✕</button>
              </div>
            ))}
            <div className="flex gap-2">
              <input placeholder="Tambah milestone" value={newMilestone} onChange={e => setNewMilestone(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && newMilestone) { setForm({ ...form, milestones: [...form.milestones, { title: newMilestone, done: false }] }); setNewMilestone('') } }} />
              <button className="btn-secondary text-xs whitespace-nowrap" onClick={() => { if (newMilestone) { setForm({ ...form, milestones: [...form.milestones, { title: newMilestone, done: false }] }); setNewMilestone('') } }}>+</button>
            </div>
          </div>
          <button className="btn-primary w-full" onClick={() => { if (form.title) { saveGoal(form); onClose() } }}>Simpan</button>
        </div>
      </Modal>
    )
  }

  const statusColor = s => s === 'Selesai' ? 'var(--success)' : s === 'Dalam Proses' ? 'var(--info)' : 'var(--text-tertiary)'

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Target Tahunan 2027</h2>
        <button onClick={() => setShowAdd(true)} className="btn-primary flex items-center gap-1.5"><Plus size={15} /> Tambah</button>
      </div>

      <div className="flex gap-2 flex-wrap">
        {['Semua', ...categories].map(c => (
          <button key={c} onClick={() => setFilter(c)}
            className="text-xs px-3 py-1.5 rounded-full transition-colors"
            style={{
              background: filter === c ? 'var(--accent)' : 'var(--bg-tertiary)',
              color: filter === c ? 'white' : 'var(--text-secondary)',
              border: `1px solid ${filter === c ? 'var(--accent)' : 'var(--border)'}`,
            }}>{c}</button>
        ))}
      </div>

      <div className="space-y-3">
        {goals.map(g => (
          <div key={g.id} className="card">
            <div className="flex items-start gap-3">
              <ProgressRing percent={g.progress} size={48} stroke={4} color={statusColor(g.status)} />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{g.title}</h4>
                    {g.description && <p className="text-xs mt-0.5" style={{ color: 'var(--text-tertiary)' }}>{g.description}</p>}
                  </div>
                  <div className="flex gap-1 ml-2">
                    <button onClick={() => setEditGoal(g)} style={{ color: 'var(--text-tertiary)' }}><Edit3 size={14} /></button>
                    <button onClick={() => deleteGoal(g.id)} style={{ color: '#ef4444' }}><Trash2 size={14} /></button>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: statusColor(g.status) + '20', color: statusColor(g.status) }}>{g.status}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-tertiary)' }}>{g.category}</span>
                  <span className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>{g.progress}%</span>
                </div>
                <div className="progress-bar mt-2">
                  <div className="progress-fill" style={{ width: `${g.progress}%`, background: statusColor(g.status) }} />
                </div>
              </div>
            </div>
            {g.milestones?.length > 0 && (
              <div className="mt-3 pt-3" style={{ borderTop: '1px solid var(--border)' }}>
                <button onClick={() => setExpanded(expanded === g.id ? null : g.id)} className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-tertiary)' }}>
                  {expanded === g.id ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                  {g.milestones.length} milestones
                </button>
                {expanded === g.id && (
                  <div className="mt-2 space-y-1">
                    {g.milestones.map((m, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs">
                        <span className="w-4 h-4 rounded border flex items-center justify-center text-[10px]"
                          style={{ background: m.done ? 'var(--success)' : 'transparent', borderColor: m.done ? 'var(--success)' : 'var(--border)', color: 'white' }}>{m.done ? '✓' : ''}</span>
                        <span style={{ color: m.done ? 'var(--text-tertiary)' : 'var(--text-primary)', textDecoration: m.done ? 'line-through' : 'none' }}>{m.title}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {showAdd && <GoalForm onClose={() => setShowAdd(false)} />}
      {editGoal && <GoalForm initial={editGoal} onClose={() => setEditGoal(null)} />}
    </div>
  )
}
