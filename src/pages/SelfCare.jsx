import { useState } from 'react'
import { Plus, Calendar } from 'lucide-react'
import { HamsterSelfCare } from '../components/Hamster'
import Modal from '../components/Modal'
import { uid } from '../store/useStore'
import { format } from 'date-fns'
import { id as idLocale } from 'date-fns/locale'

export default function SelfCare({ data, update }) {
  const [showAdd, setShowAdd] = useState(null)

  function addEntry(itemId, date) {
    update(prev => ({
      ...prev,
      selfCare: prev.selfCare.map(s => s.id === itemId ? { ...s, history: [...s.history, { id: 'sch' + uid(), date }] } : s)
    }))
  }

  function deleteEntry(itemId, entryId) {
    update(prev => ({
      ...prev,
      selfCare: prev.selfCare.map(s => s.id === itemId ? { ...s, history: s.history.filter(h => h.id !== entryId) } : s)
    }))
  }

  return (
    <div className="space-y-6">
      <div className="card flex items-center gap-4" style={{ background: 'linear-gradient(135deg, var(--accent-soft), var(--bg-secondary))' }}>
        <HamsterSelfCare size={56} />
        <div>
          <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>Self-Care</h2>
          <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Jaga diri sendiri juga ya!</p>
        </div>
      </div>

      {data.selfCare.map(item => (
        <div key={item.id} className="card">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{item.title}</h3>
              <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{item.frequency}</p>
            </div>
            <button onClick={() => setShowAdd(item.id)} className="btn-primary text-xs flex items-center gap-1">
              <Plus size={13} /> Catat
            </button>
          </div>
          {item.history.length > 0 ? (
            <div className="space-y-1.5">
              {[...item.history].reverse().map(h => (
                <div key={h.id} className="flex items-center justify-between p-2 rounded-lg" style={{ background: 'var(--bg-tertiary)' }}>
                  <div className="flex items-center gap-2">
                    <Calendar size={13} style={{ color: 'var(--text-tertiary)' }} />
                    <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
                      {format(new Date(h.date), 'd MMMM yyyy', { locale: idLocale })}
                    </span>
                  </div>
                  <button onClick={() => deleteEntry(item.id, h.id)} className="text-xs" style={{ color: 'var(--text-tertiary)' }}>✕</button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Belum ada riwayat</p>
          )}
        </div>
      ))}

      {showAdd && (
        <Modal title="Catat Jadwal" onClose={() => setShowAdd(null)}>
          <DatePicker onSave={date => { addEntry(showAdd, date); setShowAdd(null) }} />
        </Modal>
      )}
    </div>
  )
}

function DatePicker({ onSave }) {
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  return (
    <div className="space-y-3">
      <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      <button className="btn-primary w-full" onClick={() => onSave(date)}>Simpan</button>
    </div>
  )
}
