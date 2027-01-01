import { useState } from 'react'
import { CheckCircle2, Circle, Plus, Trash2, Edit3, Cloud, Globe, Zap } from 'lucide-react'
import { HamsterCommunity } from '../components/Hamster'
import Modal from '../components/Modal'
import { uid } from '../store/useStore'

export default function Community({ data, update }) {
  const [showAdd, setShowAdd] = useState(null)
  const communities = [
    { key: 'awsStudentBuilder', color: '#F97316', Icon: Cloud },
    { key: 'awsCommunityBuilder', color: '#EA580C', Icon: Globe },
    { key: 'cloudKraf', color: '#FB923C', Icon: Zap },
  ]

  function toggleTask(communityKey, taskId) {
    update(prev => ({
      ...prev,
      community: {
        ...prev.community,
        [communityKey]: {
          ...prev.community[communityKey],
          tasks: prev.community[communityKey].tasks.map(t => t.id === taskId ? { ...t, done: !t.done } : t)
        }
      }
    }))
  }

  function addCommunityTask(communityKey, task) {
    update(prev => ({
      ...prev,
      community: {
        ...prev.community,
        [communityKey]: {
          ...prev.community[communityKey],
          tasks: [...prev.community[communityKey].tasks, { ...task, id: 'ct' + uid(), done: false }]
        }
      }
    }))
  }

  function deleteCommunityTask(communityKey, taskId) {
    update(prev => ({
      ...prev,
      community: {
        ...prev.community,
        [communityKey]: {
          ...prev.community[communityKey],
          tasks: prev.community[communityKey].tasks.filter(t => t.id !== taskId)
        }
      }
    }))
  }

  return (
    <div className="space-y-6">
      <div className="card flex items-center gap-4" style={{ background: 'linear-gradient(135deg, var(--accent-soft), var(--bg-secondary))' }}>
        <HamsterCommunity size={56} />
        <div>
          <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>Manajemen Komunitas</h2>
          <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Kolaborasi bareng teman-teman!</p>
        </div>
      </div>

      {communities.map(({ key, color, Icon }) => {
        const comm = data.community[key]
        const done = comm.tasks.filter(t => t.done).length
        const pct = comm.tasks.length ? Math.round((done / comm.tasks.length) * 100) : 0
        return (
          <div key={key} className="card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: color + '20' }}><Icon size={16} style={{ color }} /></div>
                <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{comm.name}</h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold" style={{ color }}>{pct}%</span>
                <button onClick={() => setShowAdd(key)} style={{ color }}><Plus size={16} /></button>
              </div>
            </div>
            <div className="progress-bar mb-3"><div className="progress-fill" style={{ width: `${pct}%`, background: color }} /></div>
            <div className="space-y-2">
              {comm.tasks.map(t => (
                <div key={t.id} className="flex items-center gap-2 group">
                  <button onClick={() => toggleTask(key, t.id)}>
                    {t.done ? <CheckCircle2 size={16} style={{ color: 'var(--success)' }} /> : <Circle size={16} style={{ color: 'var(--text-tertiary)' }} />}
                  </button>
                  <div className="flex-1">
                    <span className={`text-sm ${t.done ? 'line-through' : ''}`} style={{ color: t.done ? 'var(--text-tertiary)' : 'var(--text-primary)' }}>{t.title}</span>
                    {t.deadline && <span className="text-[10px] ml-2" style={{ color: 'var(--text-tertiary)' }}>{t.deadline}</span>}
                  </div>
                  <button onClick={() => deleteCommunityTask(key, t.id)} className="opacity-0 group-hover:opacity-100" style={{ color: 'var(--text-tertiary)' }}>
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )
      })}

      {showAdd && <AddTaskModal communityKey={showAdd} onSave={t => { addCommunityTask(showAdd, t); setShowAdd(null) }} onClose={() => setShowAdd(null)} />}
    </div>
  )
}

function AddTaskModal({ onSave, onClose }) {
  const [title, setTitle] = useState('')
  const [deadline, setDeadline] = useState('')
  return (
    <Modal title="Tambah Tugas Komunitas" onClose={onClose}>
      <div className="space-y-3">
        <input placeholder="Judul tugas" value={title} onChange={e => setTitle(e.target.value)} autoFocus />
        <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} />
        <button className="btn-primary w-full" onClick={() => { if (title) onSave({ title, deadline }) }}>Tambah</button>
      </div>
    </Modal>
  )
}
