import { useState } from 'react'
import { Edit3, TrendingUp } from 'lucide-react'
import Modal from '../components/Modal'

const statusOptions = ['Belum Mulai', 'Dalam Proses', 'Berhasil', 'Ditunda']
const statusColors = { 'Belum Mulai': 'var(--text-tertiary)', 'Dalam Proses': 'var(--info)', 'Berhasil': 'var(--success)', 'Ditunda': 'var(--warning)' }

export default function Opportunities({ data, update }) {
  const [editOpp, setEditOpp] = useState(null)

  function saveOpp(opp) {
    update(prev => ({
      ...prev,
      careerOpportunities: prev.careerOpportunities.map(o => o.id === opp.id ? opp : o)
    }))
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Peluang Karir</h2>
      <div className="space-y-3">
        {data.careerOpportunities.map(opp => {
          const color = statusColors[opp.status] || 'var(--text-tertiary)'
          return (
            <div key={opp.id} className="card flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: color + '20' }}>
                <TrendingUp size={18} style={{ color }} />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{opp.title}</h4>
                <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: color + '20', color }}>{opp.status}</span>
                {opp.notes && <p className="text-xs mt-1" style={{ color: 'var(--text-tertiary)' }}>{opp.notes}</p>}
              </div>
              <button onClick={() => setEditOpp(opp)} style={{ color: 'var(--text-tertiary)' }}><Edit3 size={14} /></button>
            </div>
          )
        })}
      </div>

      {editOpp && (
        <Modal title="Edit Peluang" onClose={() => setEditOpp(null)}>
          <OppForm opp={editOpp} onSave={o => { saveOpp(o); setEditOpp(null) }} />
        </Modal>
      )}
    </div>
  )
}

function OppForm({ opp, onSave }) {
  const [form, setForm] = useState({ ...opp })
  return (
    <div className="space-y-3">
      <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
        {statusOptions.map(s => <option key={s}>{s}</option>)}
      </select>
      <textarea placeholder="Catatan" rows={3} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
      <button className="btn-primary w-full" onClick={() => onSave(form)}>Simpan</button>
    </div>
  )
}
